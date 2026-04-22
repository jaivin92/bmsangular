import { Component, inject } from '@angular/core';
import { ThemeService } from '../../../core/services/theme.service';

@Component({
  standalone: true,
  selector: 'app-theme-toggle',
  template: `
    <button type="button" class="theme-toggle" (click)="themeService.toggleTheme()">
      <span>{{ themeService.theme() === 'dark' ? '🌙 Dark' : '☀️ Light' }}</span>
      <small>Switch theme</small>
    </button>
  `,
  styles: [`
    .theme-toggle {
      border: 1px solid var(--border-color);
      background: var(--card-bg);
      color: var(--text-primary);
      border-radius: 999px;
      padding: .6rem 1rem;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: .5rem;
    }
    small { opacity: .7; }
  `]
})
export class ThemeToggleComponent {
  readonly themeService = inject(ThemeService);
}
