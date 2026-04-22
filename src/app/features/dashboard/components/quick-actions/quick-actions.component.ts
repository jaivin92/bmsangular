import { Component } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-quick-actions',
  template: `
    <section class="panel">
      <h2>Quick Actions</h2>
      <div class="actions">
        <button>Sync Buildings</button>
        <button>Refresh Billing</button>
        <button>Open Complaints</button>
        <button>View Notices</button>
      </div>
    </section>
  `,
  styles: [`
    .panel { background: var(--card-bg); border: 1px solid var(--border-color); border-radius: 1rem; padding: 1rem; }
    .actions { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: .75rem; }
    button { border: 1px solid var(--border-color); border-radius: .75rem; padding: .7rem; background: transparent; color: var(--text-primary); }
  `]
})
export class QuickActionsComponent {}
