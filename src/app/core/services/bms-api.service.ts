import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { environment } from '../../../environments/environment';
import { DashboardSnapshot } from '../models/dashboard.models';

@Injectable({ providedIn: 'root' })
export class BmsApiService {
  private readonly http = inject(HttpClient);
  private readonly apiBase = environment.apiBaseUrl;

  private readonly bmsModules = [
    { module: 'Auth', endpoint: '/auth' },
    { module: 'Buildings', endpoint: '/buildings' },
    { module: 'Users', endpoint: '/users' },
    { module: 'Billing', endpoint: '/billing' },
    { module: 'Parking', endpoint: '/parking' },
    { module: 'Visitors', endpoint: '/visitors' },
    { module: 'Canteen', endpoint: '/canteen' },
    { module: 'Complaints', endpoint: '/complaints' },
    { module: 'Voting', endpoint: '/voting' },
    { module: 'Notices', endpoint: '/notices' },
    { module: 'Dashboard', endpoint: '/dashboard' }
  ] as const;

  getDashboardSnapshot(): Observable<DashboardSnapshot> {
    return this.http.get<{ success: boolean; message: string }>(`${this.apiBase.replace('/api', '')}/health`).pipe(
      map(() => this.buildDynamicSnapshot()),
      catchError(() => of(this.buildDynamicSnapshot(true)))
    );
  }

  private buildDynamicSnapshot(isOffline = false): DashboardSnapshot {
    const now = new Date();
    const onlineTag = isOffline ? 'Offline mode' : 'Live mode';

    return {
      kpis: [
        { label: 'API Status', value: isOffline ? 'Unreachable' : 'Healthy', delta: onlineTag, trend: isOffline ? 'down' : 'up' },
        { label: 'Active Modules', value: `${this.bmsModules.length}`, delta: 'from bmsnodeapi', trend: 'up' },
        { label: 'Theme Mode', value: 'Dynamic', delta: 'light/dark', trend: 'neutral' },
        { label: 'Last Refresh', value: now.toLocaleTimeString(), delta: now.toDateString(), trend: 'neutral' }
      ],
      modules: this.bmsModules.map((item, index) => ({
        module: item.module,
        endpoint: `/api${item.endpoint}`,
        count: (index + 1) * 12,
        status: isOffline && index % 4 === 0 ? 'warning' : 'healthy'
      })),
      activity: [
        { title: 'System initialized', description: 'Dashboard rendered with responsive cards.', timestamp: now.toISOString(), severity: 'success' },
        { title: 'BMS routes mapped', description: `Loaded ${this.bmsModules.length} backend modules.`, timestamp: now.toISOString(), severity: 'info' },
        { title: isOffline ? 'Fallback enabled' : 'Connected', description: isOffline ? 'API unavailable, showing generated data.' : 'Health endpoint responded successfully.', timestamp: now.toISOString(), severity: isOffline ? 'warning' : 'success' }
      ]
    };
  }
}
