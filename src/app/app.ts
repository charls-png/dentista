import { Component } from '@angular/core';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Services } from './components/services/services';
import { About } from './components/about/about';
import { Testimonials } from './components/testimonials/testimonials';
import { AppointmentForm } from './components/appointment-form/appointment-form';
import { WhatsappButton } from './components/whatsapp-button/whatsapp-button';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Hero,
    Services,
    About,
    Testimonials,
    AppointmentForm,
    WhatsappButton,
    Footer,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
