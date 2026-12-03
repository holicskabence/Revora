import { Component, inject } from '@angular/core';
import { LucideDownload } from '@lucide/angular';
import { TranslatePipe } from '@ngx-translate/core';
import { REPORT_IDS } from '../../../models/report';
import { ReportStoreService } from '../../../services/report-store.service';
import { ButtonComponent } from '../../shared/button/button.component';
import { PageHeaderComponent } from '../../shared/page-header/page-header.component';
import { PanelComponent } from '../../shared/panel/panel.component';

@Component({
  selector: 'app-reports-page',
  imports: [TranslatePipe, LucideDownload, ButtonComponent, PageHeaderComponent, PanelComponent],
  templateUrl: './reports-page.component.html',
  styleUrl: './reports-page.component.css',
})
export class ReportsPageComponent {
  protected readonly reportStore = inject(ReportStoreService);
  protected readonly reportIds = REPORT_IDS;
}
