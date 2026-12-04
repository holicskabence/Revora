import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { WorkspacePlan } from '../../../models/user';
import { WorkspaceBilling } from '../../../models/workspace';
import { ButtonComponent } from '../../shared/button/button.component';
import { ProgressBarComponent } from '../../shared/progress-bar/progress-bar.component';
import { SkeletonComponent } from '../../shared/skeleton/skeleton.component';

@Component({
  selector: 'app-billing-summary',
  imports: [CurrencyPipe, DatePipe, RouterLink, TranslatePipe, ButtonComponent, ProgressBarComponent, SkeletonComponent],
  templateUrl: './billing-summary.component.html',
  styleUrl: './billing-summary.component.css',
})
export class BillingSummaryComponent {
  readonly plan = input.required<WorkspacePlan>();
  readonly billing = input.required<WorkspaceBilling | null>();
}
