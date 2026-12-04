import { CurrencyPipe } from '@angular/common';
import { Component, ElementRef, Injector, OnInit, afterNextRender, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { map, startWith } from 'rxjs';
import { SUBSCRIPTION_PLANS } from '../../../models/plan';
import { BILLING_INTERVALS, BillingInterval } from '../../../models/subscription';
import { CustomerStoreService } from '../../../services/customer-store.service';
import { PricingStoreService } from '../../../services/pricing-store.service';
import { visibleErrorKey } from '../../../utils/form-errors';
import { planPrice } from '../../../utils/plan-price';
import { AvatarComponent } from '../../shared/avatar/avatar.component';
import { ButtonComponent } from '../../shared/button/button.component';
import { FieldComponent } from '../../shared/field/field.component';
import { InputComponent } from '../../shared/input/input.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { SegmentOption, SegmentedControlComponent } from '../../shared/segmented-control/segmented-control.component';
import { SelectComponent } from '../../shared/select/select.component';
import { CustomerFormValue, createCustomerForm, toCreateCustomerRequest } from './customer-form';

type CustomerFormField = Exclude<keyof CustomerFormValue, 'plan' | 'interval'>;

interface TextField {
  readonly name: CustomerFormField;
  readonly type: 'text' | 'email' | 'tel';
  readonly autocomplete: string;
  readonly wide?: boolean;
  readonly hasHint?: boolean;
}

interface FieldGroup {
  readonly key: 'company' | 'contact';
  readonly fields: readonly TextField[];
}

const COMPANY_FIELDS: readonly TextField[] = [
  { name: 'name', type: 'text', autocomplete: 'organization', wide: true },
  { name: 'email', type: 'email', autocomplete: 'email', hasHint: true },
  { name: 'taxId', type: 'text', autocomplete: 'off', hasHint: true },
];

const CONTACT_FIELDS: readonly TextField[] = [
  { name: 'contactName', type: 'text', autocomplete: 'name' },
  { name: 'phone', type: 'tel', autocomplete: 'tel' },
  { name: 'street', type: 'text', autocomplete: 'street-address', wide: true },
  { name: 'postalCode', type: 'text', autocomplete: 'postal-code' },
  { name: 'city', type: 'text', autocomplete: 'address-level2' },
  { name: 'country', type: 'text', autocomplete: 'country-name', wide: true },
];

const FIELD_GROUPS: readonly FieldGroup[] = [
  { key: 'company', fields: COMPANY_FIELDS },
  { key: 'contact', fields: CONTACT_FIELDS },
];

@Component({
  selector: 'app-customer-form-page',
  imports: [
    CurrencyPipe,
    ReactiveFormsModule,
    RouterLink,
    TranslatePipe,
    AvatarComponent,
    ButtonComponent,
    FieldComponent,
    InputComponent,
    PageHeaderComponent,
    PanelComponent,
    SegmentedControlComponent,
    SelectComponent,
  ],
  templateUrl: './customer-form-page.component.html',
  styleUrl: './customer-form-page.component.css',
})
export class CustomerFormPageComponent implements OnInit {
  private readonly customerStore = inject(CustomerStoreService);
  private readonly pricingStore = inject(PricingStoreService);
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  protected readonly fieldGroups = FIELD_GROUPS;
  protected readonly plans = SUBSCRIPTION_PLANS;
  protected readonly intervalOptions: readonly SegmentOption<BillingInterval>[] = BILLING_INTERVALS.map(interval => ({
    value: interval,
    labelKey: `pricing.interval.${interval}`,
  }));
  protected readonly saving = signal(false);
  protected readonly submitted = signal(false);
  protected readonly form = createCustomerForm(this.customerStore.takenEmails);

  private readonly formValue = toSignal(
    this.form.valueChanges.pipe(
      startWith(null),
      map(() => this.form.getRawValue()),
    ),
    { requireSync: true },
  );
  protected readonly interval = computed(() => this.formValue().interval);
  protected readonly monthlyPrices = computed(() => new Map(this.pricingStore.plans().map(plan => [plan.id, plan.monthlyPrice])));
  protected readonly price = computed(() => {
    const monthlyPrice = this.monthlyPrices().get(this.formValue().plan);
    return monthlyPrice === undefined ? null : planPrice(monthlyPrice, this.interval());
  });
  protected readonly displayName = computed(() => this.formValue().name.trim());

  ngOnInit(): void {
    if (this.pricingStore.status() === 'idle') {
      void this.pricingStore.load();
    }
    if (this.customerStore.status() === 'idle') {
      void this.customerStore.load();
    }
  }

  protected errorKey(field: CustomerFormField): string | null {
    return visibleErrorKey(this.form.controls[field], `customers.form.errors.${field}`, this.submitted());
  }

  protected setInterval(interval: BillingInterval): void {
    this.form.controls.interval.setValue(interval);
  }

  protected async save(): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      afterNextRender(() => this.host.nativeElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), {
        injector: this.injector,
      });
      return;
    }
    this.saving.set(true);
    try {
      await this.customerStore.create(toCreateCustomerRequest(this.form.getRawValue()));
      await this.router.navigateByUrl('/customers');
    } finally {
      this.saving.set(false);
    }
  }
}
