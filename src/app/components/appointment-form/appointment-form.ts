import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StorageService } from '../../services/storage';

@Component({
  selector: 'app-appointment-form',
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-form.html',
  styleUrl: './appointment-form.scss',
})
export class AppointmentForm {
  submitted = signal(false);

  services = [
    'Limpieza Dental', 'Blanqueamiento', 'Ortodoncia',
    'Implantes Dentales', 'Endodoncia', 'Odontopediatría',
    'Urgencia Dental', 'Consulta General',
  ];

  form = {
    name: '',
    phone: '',
    service: '',
    date: '',
    message: '',
  };

  minDate = new Date().toISOString().split('T')[0];

  constructor(private storage: StorageService) {}

  onSubmit() {
    if (!this.form.name || !this.form.phone || !this.form.service) return;
    this.storage.saveAppointment(this.form);
    this.submitted.set(true);
    this.form = { name: '', phone: '', service: '', date: '', message: '' };
  }

  reset() {
    this.submitted.set(false);
  }

  get waUrl(): string {
    const phone = '525512345678';
    const msg = `Hola Dra. Ramírez, soy ${this.form.name || 'un paciente'} y me gustaría agendar una cita para ${this.form.service || 'consulta general'}.`;
    return `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  }
}
