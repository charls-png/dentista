import { Injectable } from '@angular/core';

export interface Appointment {
  name: string;
  phone: string;
  service: string;
  date: string;
  message: string;
  createdAt: string;
}

@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly APPOINTMENTS_KEY = 'dental_appointments';
  private readonly VISITED_KEY = 'dental_visited';
  saveAppointment(data: Omit<Appointment, 'createdAt'>): void {
    const appointments = this.getAppointments();
    appointments.push({ ...data, createdAt: new Date().toISOString() });
    localStorage.setItem(this.APPOINTMENTS_KEY, JSON.stringify(appointments));
  }

  getAppointments(): Appointment[] {
    const raw = localStorage.getItem(this.APPOINTMENTS_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  markVisited(): void {
    localStorage.setItem(this.VISITED_KEY, 'true');
  }

  hasVisited(): boolean {
    return localStorage.getItem(this.VISITED_KEY) === 'true';
  }

  clearAppointments(): void {
    localStorage.removeItem(this.APPOINTMENTS_KEY);
  }
}
