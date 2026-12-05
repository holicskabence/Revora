import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Invoice } from '../../../models/invoice';
import { RelativeDayPipe } from '../../../pipes/relative-day.pipe';
import { EmptyStateComponent } from '../../shared/empty-state/empty-state.component';
import { ListRowComponent } from '../../shared/list-row/list-row.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

const SKELETON_ROWS = [1, 2, 3, 4, 5];

@Component({
  selector: 'app-due-soon-list',
  imports: [CurrencyPipe, DatePipe, TranslatePipe, RelativeDayPipe, EmptyStateComponent, ListRowComponent, SkeletonComponent],
  template: `
    @let invoiceList = invoices();
    @if (invoiceList === null) {
      <ul class="rows" aria-hidden="true">
        @for (row of skeletonRows; track row) {
          <li><app-skeleton class="row-skeleton" /></li>
        }
      </ul>
    } @else if (invoiceList.length === 0) {
      <app-empty-state [heading]="'invoices.dueSoon.emptyHeading' | translate" [message]="'invoices.dueSoon.emptyMessage' | translate" />
    } @else {
      <ul class="rows">
        @for (invoice of invoiceList; track invoice.id) {
          <li>
            <app-list-row
              [name]="invoice.customerName"
              [meta]="'invoices.dueSoon.meta' | translate: { number: invoice.number, relative: (invoice.dueOn | relativeDay) }"
            >
              <span class="amount">{{ invoice.amount | currency: undefined : 'symbol' : '1.0-0' }}</span>
              <span class="secondary">{{ invoice.dueOn | date: 'MMM d' }}</span>
            </app-list-row>
          </li>
        }
      </ul>
    }
  `,
  styleUrl: '../../shared/side-list.css',
})
export class DueSoonListComponent {
  readonly invoices = input.required<readonly Invoice[] | null>();

  protected readonly skeletonRows = SKELETON_ROWS;
}
