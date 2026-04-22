import { Component, Input } from '@angular/core';
import { KpiMetric } from '../../../../core/models/dashboard.models';

@Component({
  standalone: true,
  selector: 'app-kpi-card',
  templateUrl: './kpi-card.component.html',
  styleUrl: './kpi-card.component.scss'
})
export class KpiCardComponent {
  @Input({ required: true }) kpi!: KpiMetric;
}
