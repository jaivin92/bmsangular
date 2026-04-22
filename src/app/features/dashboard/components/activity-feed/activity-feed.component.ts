import { Component, Input } from '@angular/core';
import { NgClass, NgFor } from '@angular/common';
import { ActivityItem } from '../../../../core/models/dashboard.models';

@Component({
  standalone: true,
  selector: 'app-activity-feed',
  imports: [NgClass, NgFor],
  templateUrl: './activity-feed.component.html',
  styleUrl: './activity-feed.component.scss'
})
export class ActivityFeedComponent {
  @Input({ required: true }) activity!: ActivityItem[];
}
