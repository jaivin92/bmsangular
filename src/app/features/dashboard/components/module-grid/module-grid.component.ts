import { Component, Input } from '@angular/core';
import { NgClass, NgFor } from '@angular/common';
import { ModuleStat } from '../../../../core/models/dashboard.models';

@Component({
  standalone: true,
  selector: 'app-module-grid',
  imports: [NgClass, NgFor],
  templateUrl: './module-grid.component.html',
  styleUrl: './module-grid.component.scss'
})
export class ModuleGridComponent {
  @Input({ required: true }) modules!: ModuleStat[];
}
