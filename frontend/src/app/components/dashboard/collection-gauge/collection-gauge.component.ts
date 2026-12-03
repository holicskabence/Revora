import { CurrencyPipe, PercentPipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { CollectionSummary } from '../../../models/dashboard';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TrendComponent } from '../../shared/trend/trend.component';

const GAUGE_PATH_LENGTH = 100;

@Component({
  selector: 'app-collection-gauge',
  imports: [CurrencyPipe, PercentPipe, TranslatePipe, SkeletonComponent, TrendComponent],
  templateUrl: './collection-gauge.component.html',
  styleUrl: './collection-gauge.component.css',
})
export class CollectionGaugeComponent {
  readonly collection = input.required<CollectionSummary | null>();

  protected readonly pathLength = GAUGE_PATH_LENGTH;
  protected readonly rate = computed(() => {
    const collection = this.collection();
    return collection && collection.billed > 0 ? Math.min(1, collection.collected / collection.billed) : 0;
  });
  protected readonly dashArray = computed(() => `${this.rate() * GAUGE_PATH_LENGTH} ${GAUGE_PATH_LENGTH}`);
}
