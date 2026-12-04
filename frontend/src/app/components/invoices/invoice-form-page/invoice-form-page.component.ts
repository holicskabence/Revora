import { Component, ElementRef, Injector, OnInit, afterNextRender, computed, inject, input, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { map, merge, startWith } from 'rxjs';
import {
  DISCOUNT_KINDS,
  DiscountKind,
  INVOICE_PAYMENT_OPTIONS,
  NewInvoiceStatus,
  PAYMENT_TERMS,
  PAYMENT_TERM_DAYS,
} from '../../../models/invoice';
import { CustomerStoreService } from '../../../services/customer-store.service';
import { InvoiceStoreService } from '../../../services/invoice-store.service';
import { SessionStoreService } from '../../../services/session-store.service';
import { addDays } from '../../../utils/calendar';
import { visibleErrorKey } from '../../../utils/form-errors';
import { calculateInvoiceTotals, lineAmount } from '../../../utils/invoice-totals';
import { TODAY } from '../../../utils/today';
import { ButtonComponent } from '../../shared/button/button.component';
import { CheckboxComponent } from '../../shared/checkbox/checkbox.component';
import { FieldComponent } from '../../shared/field/field.component';
import { InputComponent } from '../../shared/input/input.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PanelComponent } from '../../shared/panel/panel.component';
import { SegmentOption, SegmentedControlComponent } from '../../shared/segmented-control/segmented-control.component';
import { SelectComponent } from '../../shared/select/select.component';
import { InvoiceLineItemsComponent } from '../invoice-line-items/invoice-line-items.component';
import { InvoicePreviewComponent } from '../invoice-preview/invoice-preview.component';
import { InvoiceTotalsComponent } from '../invoice-totals/invoice-totals.component';
import { createInvoiceForm, toInvoiceContent } from './invoice-form';

type InvoiceFormField =
  'customerName' | 'customerEmail' | 'issuedOn' | 'dueOn' | 'reference' | 'discountValue' | 'notes' | 'footer' | 'memo';

@Component({
  selector: 'app-invoice-form-page',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    TranslatePipe,
    ButtonComponent,
    CheckboxComponent,
    FieldComponent,
    InputComponent,
    InvoiceLineItemsComponent,
    InvoicePreviewComponent,
    InvoiceTotalsComponent,
    PageHeaderComponent,
    PanelComponent,
    SegmentedControlComponent,
    SelectComponent,
  ],
  templateUrl: './invoice-form-page.component.html',
  styleUrl: './invoice-form-page.component.css',
})
export class InvoiceFormPageComponent implements OnInit {
  private readonly invoiceStore = inject(InvoiceStoreService);
  private readonly sessionStore = inject(SessionStoreService);
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  protected readonly customerStore = inject(CustomerStoreService);
  protected readonly company = this.sessionStore.company;
  protected readonly defaults = this.sessionStore.invoiceDefaults;
  protected readonly paymentTerms = PAYMENT_TERMS;
  protected readonly paymentOptions = INVOICE_PAYMENT_OPTIONS;
  protected readonly discountOptions: readonly SegmentOption<DiscountKind>[] = DISCOUNT_KINDS.map(kind => ({
    value: kind,
    labelKey: `invoices.editor.discount.${kind}`,
  }));
  protected readonly saving = signal(false);
  protected readonly submitted = signal(false);
  protected readonly form = createInvoiceForm(this.defaults(), inject(TODAY));

  private readonly formValue = toSignal(
    this.form.valueChanges.pipe(
      startWith(null),
      map(() => this.form.getRawValue()),
    ),
    { requireSync: true },
  );
  protected readonly number = computed(() => this.invoiceStore.nextNumber(this.defaults().numberPrefix));
  private readonly selectedCustomer = computed(() => {
    const customerId = this.formValue().customerId;
    return this.customerStore.byName().find(customer => customer.id === customerId) ?? null;
  });
  protected readonly preview = computed(() => toInvoiceContent(this.formValue(), this.number(), this.selectedCustomer()?.billing ?? null));
  protected readonly totals = computed(() => calculateInvoiceTotals(this.preview().lines, this.preview().discount));
  protected readonly lineAmounts = computed(() => this.preview().lines.map(lineAmount));
  protected readonly discountKind = computed(() => this.formValue().discountKind);
  protected readonly isOtherCustomer = computed(() => this.formValue().customerId === '');

  readonly customer = input<string>();

  constructor() {
    const { customerId, issuedOn, paymentTerm } = this.form.controls;
    customerId.valueChanges.pipe(takeUntilDestroyed()).subscribe(id => this.applyCustomer(id));
    merge(issuedOn.valueChanges, paymentTerm.valueChanges)
      .pipe(takeUntilDestroyed())
      .subscribe(() => this.syncDueDate());
  }

  ngOnInit(): void {
    if (this.invoiceStore.status() === 'idle') {
      void this.invoiceStore.load();
    }
    void this.preselectCustomer();
  }

  protected errorKey(field: InvoiceFormField): string | null {
    const controlError = visibleErrorKey(this.form.controls[field], `invoices.editor.errors.${field}`, this.submitted());
    if (controlError) {
      return controlError;
    }
    return this.formErrorKey(field);
  }

  protected groupErrorKey(control: AbstractControl, keyPrefix: string): string | null {
    return visibleErrorKey(control, keyPrefix, this.submitted());
  }

  protected setDiscountKind(kind: DiscountKind): void {
    this.form.controls.discountKind.setValue(kind);
  }

  protected async save(status: NewInvoiceStatus): Promise<void> {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      afterNextRender(() => this.focusFirstInvalidField(), { injector: this.injector });
      return;
    }
    this.saving.set(true);
    try {
      const invoice = await this.invoiceStore.create({ ...this.preview(), status });
      await this.router.navigate(['/invoices', invoice.id]);
    } finally {
      this.saving.set(false);
    }
  }

  private formErrorKey(field: InvoiceFormField): string | null {
    if (!this.submitted() && !this.form.controls[field].touched) {
      return null;
    }
    if (field === 'dueOn' && this.form.hasError('dateBefore')) {
      return 'invoices.editor.errors.dueOn.dateBefore';
    }
    if (field === 'discountValue' && this.form.hasError('discountTooHigh')) {
      return `invoices.editor.errors.discountValue.tooHigh.${this.discountKind()}`;
    }
    return null;
  }

  private async preselectCustomer(): Promise<void> {
    if (this.customerStore.status() === 'idle') {
      await this.customerStore.load();
    }
    const customerId = this.customer();
    if (customerId) {
      this.form.controls.customerId.setValue(customerId);
    }
  }

  private focusFirstInvalidField(): void {
    this.host.nativeElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }

  private applyCustomer(customerId: string): void {
    const customer = this.customerStore.byName().find(candidate => candidate.id === customerId);
    const { customerName, customerEmail } = this.form.controls;
    if (customer) {
      customerName.setValue(customer.name);
      customerEmail.setValue(customer.email);
      customerName.disable();
      customerEmail.disable();
      return;
    }
    customerName.enable();
    customerEmail.enable();
    customerName.reset();
    customerEmail.reset();
  }

  private syncDueDate(): void {
    const { issuedOn, paymentTerm, dueOn } = this.form.controls;
    const term = paymentTerm.value;
    if (term === 'custom') {
      dueOn.enable();
      return;
    }
    if (issuedOn.value !== '') {
      dueOn.setValue(addDays(issuedOn.value, PAYMENT_TERM_DAYS[term]));
    }
    dueOn.disable();
  }
}
