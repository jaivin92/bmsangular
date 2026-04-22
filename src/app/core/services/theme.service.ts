import { Injectable, computed, signal } from '@angular/core';

export type ThemeMode = 'light' | 'dark';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly key = 'bms-theme';
  private readonly _theme = signal<ThemeMode>(this.getInitialTheme());
  readonly theme = computed(() => this._theme());

  constructor() {
    this.applyTheme(this._theme());
  }

  toggleTheme(): void {
    const next = this._theme() === 'dark' ? 'light' : 'dark';
    this._theme.set(next);
    this.applyTheme(next);
  }

  private getInitialTheme(): ThemeMode {
    const cached = localStorage.getItem(this.key) as ThemeMode | null;
    if (cached === 'light' || cached === 'dark') {
      return cached;
    }

    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  private applyTheme(theme: ThemeMode): void {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(this.key, theme);
  }
}
