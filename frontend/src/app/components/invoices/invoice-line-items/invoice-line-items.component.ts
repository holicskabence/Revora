import { CurrencyPipe } from '@angular/common';
import { Component, OnInit, computed, inject, input } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, FormArray, FormControl, ReactiveFormsModule } from '@angular/forms';
import { LucideCopy, LucidePlus, LucideTrash } from '@lucide/angular';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { PricingStoreService } from '../../../services/pricing-store.service';
import { visibleErrorKey } from '../../../utils/form-errors';
import { planPrice } from '../../../utils/plan-price';
import { ButtonComponent } from '../../shared/button/button.component';
import { IconButtonComponent } from '../../shared/icon-button/icon-button.component';
import { InputComponent } from '../../shared/input/input.component';
import { SelectComponent } from '../../shared/select/select.component';
import { DEFAULT_LINE_QUANTITY, InvoiceLineForm, createLineForm } from '../invoice-form-page/invoice-form';

interface CatalogItem {
  readonly id: string;
  readonly labelKey: string;
  readonly nameKey: string;
  readonly detailKey: string;
  readonly unitPrice: number;
}

interface CatalogGroup {
  readonly labelKey: string;
  readonly items: readonly CatalogItem[];
}

type LineField = 'description' | 'quantity' | 'unitPrice' | 'taxRate';

@Component({
  selector: 'app-invoice-line-items',
  imports: [
    CurrencyPipe,
    ReactiveFormsModule,
    TranslatePipe,
    LucideCopy,
    LucidePlus,
    LucideTrash,
    ButtonComponent,
    IconButtonComponent,
    InputComponent,
    SelectComponent,
  ],
  templateUrl: './invoice-line-items.component.html',
  styleUrl: './invoice-line-items.component.css',
})
export class InvoiceLineItemsComponent implements OnInit {
  private readonly pricingStore = inject(PricingStoreService);
  private readonly translate = inject(TranslateService);

  readonly lines = input.required<FormArray<InvoiceLineForm>>();
  readonly amounts = input.required<readonly number[]>();
  readonly defaultTaxRate = input.required<number>();
  readonly submitted = input.required<boolean>();

  protected readonly catalogChoice = new FormControl('', { nonNullable: true });
  protected readonly catalog = computed<readonly CatalogGroup[]>(() => [
    {
      labelKey: 'invoices.editor.catalog.plans',
      items: this.pricingStore.plans().flatMap(plan =>
        (['monthly', 'yearly'] as const).map(interval => ({
          id: `${plan.id}-${interval}`,
          labelKey: 'invoices.editor.catalog.planItem',
          nameKey: `plans.${plan.id}`,
          detailKey: `invoices.editor.catalog.${interval}`,
          unitPrice: planPrice(plan.monthlyPrice, interval).billedAmount,
        })),
      ),
    },
    {
      labelKey: 'invoices.editor.catalog.addOns',
      items: this.pricingStore.addOns().map(addOn => ({
        id: addOn.id,
        labelKey: 'invoices.editor.catalog.addOnItem',
        nameKey: addOn.nameKey,
        detailKey: `invoices.editor.catalog.per.${addOn.unit}`,
        unitPrice: addOn.monthlyPrice,
      })),
    },
  ]);

  constructor() {
    this.catalogChoice.valueChanges.pipe(takeUntilDestroyed()).subscribe(itemId => this.addFromCatalog(itemId));
  }

  ngOnInit(): void {
    if (this.pricingStore.status() === 'idle') {
      void this.pricingStore.load();
    }
  }

  protected errorKey(control: AbstractControl, field: LineField): string | null {
    return visibleErrorKey(control, `invoices.editor.errors.${field}`, this.submitted());
  }

  protected addLine(): void {
    this.lines().push(createLineForm({ taxRate: this.defaultTaxRate() }));
  }

  protected duplicateLine(index: number): void {
    this.lines().insert(index + 1, createLineForm(this.lines().at(index).getRawValue()));
  }

  protected removeLine(index: number): void {
    this.lines().removeAt(index);
  }

  private addFromCatalog(itemId: string): void {
    const item = this.catalog()
      .flatMap(group => group.items)
      .find(candidate => candidate.id === itemId);
    this.catalogChoice.setValue('', { emitEvent: false });
    if (!item) {
      return;
    }
    const description = String(
      this.translate.instant(item.labelKey, {
        name: this.translate.instant(item.nameKey),
        detail: this.translate.instant(item.detailKey),
      }),
    );
    const lines = this.lines();
    const firstLine = lines.at(0);
    const values = { description, quantity: DEFAULT_LINE_QUANTITY, unitPrice: item.unitPrice, taxRate: this.defaultTaxRate() };
    if (lines.length === 1 && firstLine.pristine && firstLine.controls.description.value === '') {
      firstLine.setValue(values);
      return;
    }
    lines.push(createLineForm(values));
  }
}
