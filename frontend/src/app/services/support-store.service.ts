import { Injectable, computed, inject, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { LoadStatus } from '../models/load-status';
import { ServiceStatus, SupportTicket } from '../models/support';
import { SupportApiService } from './support-api.service';

@Injectable({ providedIn: 'root' })
export class SupportStoreService {
  private readonly supportApi = inject(SupportApiService);
  private readonly ticketsSignal = signal<readonly SupportTicket[]>([]);
  private readonly servicesSignal = signal<readonly ServiceStatus[]>([]);
  private readonly statusSignal = signal<LoadStatus>('idle');

  readonly status = this.statusSignal.asReadonly();
  readonly tickets = this.ticketsSignal.asReadonly();
  readonly services = this.servicesSignal.asReadonly();
  readonly openTicketCount = computed(() => this.tickets().filter(ticket => ticket.status !== 'resolved').length);
  readonly disruptedServiceCount = computed(() => this.services().filter(service => service.state !== 'operational').length);

  async load(): Promise<void> {
    this.statusSignal.set('loading');
    try {
      const [tickets, services] = await Promise.all([
        firstValueFrom(this.supportApi.getTickets()),
        firstValueFrom(this.supportApi.getServiceStatus()),
      ]);
      this.ticketsSignal.set(tickets);
      this.servicesSignal.set(services);
      this.statusSignal.set('loaded');
    } catch {
      this.statusSignal.set('failed');
    }
  }
}
