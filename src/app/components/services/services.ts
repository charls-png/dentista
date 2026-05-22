import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Service {
  icon: string;
  title: string;
  desc: string;
  price: string;
  color: string;
  features: string[];
}

@Component({
  selector: 'app-services',
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  activeIndex = signal<number | null>(null);

  services: Service[] = [
    {
      icon: 'fas fa-teeth',
      title: 'Limpieza Dental',
      desc: 'Eliminación de sarro y manchas para una boca limpia y saludable.',
      price: 'Desde $400',
      color: '#0077b6',
      features: ['Ultrasonido profesional', 'Pulido dental', 'Aplicación de flúor'],
    },
    {
      icon: 'fas fa-tooth',
      title: 'Blanqueamiento',
      desc: 'Sonrisa hasta 8 tonos más blanca con tecnología LED de última generación.',
      price: 'Desde $1,800',
      color: '#00b4d8',
      features: ['Sin dolor', 'Resultados inmediatos', 'Dura hasta 2 años'],
    },
    {
      icon: 'fas fa-teeth-open',
      title: 'Ortodoncia',
      desc: 'Brackets metálicos, estéticos y alineadores transparentes Invisalign.',
      price: 'Desde $8,000',
      color: '#023e8a',
      features: ['Evaluación gratuita', 'Brackets o Invisalign', 'Seguimiento mensual'],
    },
    {
      icon: 'fas fa-syringe',
      title: 'Implantes Dentales',
      desc: 'Reemplaza dientes perdidos con implantes de titanio de alta durabilidad.',
      price: 'Desde $12,000',
      color: '#7b2d8b',
      features: ['Titanio médico', 'Garantía de 5 años', 'Estética natural'],
    },
    {
      icon: 'fas fa-shield-virus',
      title: 'Endodoncia',
      desc: 'Tratamiento de conductos para salvar tu diente natural sin extraerlo.',
      price: 'Desde $2,500',
      color: '#0d6e4b',
      features: ['Sin dolor con anestesia', 'Una sola sesión', 'Alta tasa de éxito'],
    },
    {
      icon: 'fas fa-child',
      title: 'Odontopediatría',
      desc: 'Atención especializada y amigable para los pequeños de la familia.',
      price: 'Desde $300',
      color: '#d4730e',
      features: ['Ambiente infantil', 'Técnicas sin miedo', 'Selladores y flúor'],
    },
  ];

  toggleCard(i: number) {
    this.activeIndex.update(v => (v === i ? null : i));
  }

  scrollToCita() {
    document.querySelector('#cita')?.scrollIntoView({ behavior: 'smooth' });
  }
}
