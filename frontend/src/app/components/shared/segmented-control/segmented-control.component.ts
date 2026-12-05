import { Component, computed, input, model } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

export interface SegmentOption<T extends string> {
  readonly value: T;
  readonly labelKey: string;
}

let nextGroupId = 0;

@Component({
  selector: 'app-segmented-control',
  imports: [TranslatePipe],
  templateUrl: './segmented-control.component.html',
  styleUrl: './segmented-control.component.css',
  host: {
    role: 'radiogroup',
    '[attr.aria-label]': 'label()',
    '[style.--segment-count]': 'options().length',
    '[style.--segment-index]': 'selectedIndex()',
  },
})
export class SegmentedControlComponent<T extends string> {
  readonly options = input.required<readonly SegmentOption<T>[]>();
  readonly value = model.required<T>();
  readonly label = input.required<string>();

  protected readonly groupName = `segmented-control-${nextGroupId++}`;
  protected readonly selectedIndex = computed(() =>
    Math.max(
      0,
      this.options().findIndex(option => option.value === this.value()),
    ),
  );
}
