import { CurrencyPipe, PercentPipe } from '@angular/common';
import { Component, computed, input, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { CollectionSummary } from '../../../models/dashboard';
import { GaugeGeometry, buildGaugePieces } from '../../../utils/gauge-geometry';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';
import { TrendComponent } from '../../shared/trend/trend.component';

const GAUGE_GEOMETRY: GaugeGeometry = { centerX: 100, centerY: 100, outerRadius: 94, innerRadius: 66, segmentCount: 5, gapDegrees: 7 };
const SEGMENT_COLORS = ['var(--clr-gauge-1)', 'var(--clr-gauge-2)', 'var(--clr-gauge-3)', 'var(--clr-gauge-4)', 'var(--clr-gauge-5)'];
const INACTIVE_COLOR = 'var(--clr-chart-inactive)';

let nextInstanceId = 0;

type GaugeRegion = 'collected' | 'outstanding';

@Component({
  selector: 'app-collection-gauge',
  imports: [CurrencyPipe, PercentPipe, TranslatePipe, SkeletonComponent, TrendComponent],
  templateUrl: './collection-gauge.component.html',
  styleUrl: './collection-gauge.component.css',
})
export class CollectionGaugeComponent {
  readonly collection = input.required<CollectionSummary | null>();

  private readonly instanceId = nextInstanceId++;
  protected readonly patternId = `gauge-hatch-${this.instanceId}`;
  protected readonly insetId = `gauge-inset-${this.instanceId}`;
  protected readonly raisedId = `gauge-raised-${this.instanceId}`;
  protected readonly rate = computed(() => {
    const collection = this.collection();
    return collection && collection.billed > 0 ? Math.min(1, collection.collected / collection.billed) : 0;
  });
  protected readonly pieces = computed(() => {
    const pieces = buildGaugePieces(this.rate(), GAUGE_GEOMETRY).map(piece => ({
      ...piece,
      color: piece.filled ? SEGMENT_COLORS[piece.segmentIndex] : INACTIVE_COLOR,
    }));
    return [...pieces.filter(piece => !piece.filled), ...pieces.filter(piece => piece.filled)];
  });
  protected readonly outstanding = computed(() => {
    const collection = this.collection();
    return collection ? Math.max(0, collection.billed - collection.collected) : 0;
  });
  protected readonly activeRegion = signal<GaugeRegion | null>(null);

  protected regionOf(filled: boolean): GaugeRegion {
    return filled ? 'collected' : 'outstanding';
  }
}
