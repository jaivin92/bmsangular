import { Component, inject } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { BmsApiService } from '../../core/services/bms-api.service';
import { ThemeToggleComponent } from '../../shared/components/theme-toggle/theme-toggle.component';
import { KpiCardComponent } from './components/kpi-card/kpi-card.component';
import { ModuleGridComponent } from './components/module-grid/module-grid.component';
import { ActivityFeedComponent } from './components/activity-feed/activity-feed.component';
import { QuickActionsComponent } from './components/quick-actions/quick-actions.component';

@Component({
  standalone: true,
  selector: 'app-dashboard-page',
  imports: [AsyncPipe, NgIf, NgFor, ThemeToggleComponent, KpiCardComponent, ModuleGridComponent, ActivityFeedComponent, QuickActionsComponent],
  templateUrl: './dashboard-page.component.html',
  styleUrl: './dashboard-page.component.scss'
})
export class DashboardPageComponent {
  private readonly api = inject(BmsApiService);
  readonly snapshot$ = this.api.getDashboardSnapshot();
}
