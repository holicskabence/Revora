import { Component, computed, input, output } from '@angular/core';
import { LucideChevronLeft, LucideChevronRight } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { IconButtonComponent } from '../icon-button/icon-button.component';

@Component({
  selector: 'app-pagination',
  imports: [TranslatePipe, LucideChevronLeft, LucideChevronRight, IconButtonComponent],
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css',
})
export class PaginationComponent {
  readonly page = input.required<number>();
  readonly pageCount = input.required<number>();
  readonly firstIndex = input.required<number>();
  readonly lastIndex = input.required<number>();
  readonly total = input.required<number>();
  readonly pageChange = output<number>();

  protected readonly pages = computed(() => Array.from({ length: this.pageCount() }, (_, index) => index + 1));
}
