import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-whatsapp-button',
  imports: [],
  templateUrl: './whatsapp-button.html',
  styleUrl: './whatsapp-button.scss',
})
export class WhatsappButton {
  readonly phone = '525512345678';
  readonly message = 'Hola Dra. Ramírez, me gustaría agendar una cita dental.';
  showTooltip = signal(false);

  get waUrl(): string {
    return `https://wa.me/${this.phone}?text=${encodeURIComponent(this.message)}`;
  }
}
