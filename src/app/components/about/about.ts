import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  credentials = [
    { icon: 'fas fa-graduation-cap', text: 'UNAM — Cirujano Dentista, 2010' },
    { icon: 'fas fa-award', text: 'Especialidad en Implantología, UAG 2013' },
    { icon: 'fas fa-certificate', text: 'Certificación en Ortodoncia, CMIO 2015' },
    { icon: 'fas fa-briefcase-medical', text: 'Cédula Profesional: 8435021' },
  ];

  values = [
    { icon: 'fas fa-heart', title: 'Empatía', desc: 'Escuchamos tus necesidades y miedos con total comprensión.' },
    { icon: 'fas fa-microscope', title: 'Precisión', desc: 'Diagnósticos exactos respaldados por tecnología de punta.' },
    { icon: 'fas fa-shield-alt', title: 'Seguridad', desc: 'Protocolos de esterilización y bioseguridad estrictos.' },
  ];

  scrollToCita() {
    document.querySelector('#cita')?.scrollIntoView({ behavior: 'smooth' });
  }
}
