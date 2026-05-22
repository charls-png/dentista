import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Testimonial {
  name: string;
  service: string;
  text: string;
  rating: number;
  avatar: string;
  isUserAdded?: boolean;
}

@Component({
  selector: 'app-testimonials',
  imports: [CommonModule, FormsModule],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials implements OnInit {
  private readonly STORAGE_KEY = 'dental_testimonials';

  showForm = signal(false);
  formSubmitted = signal(false);
  activeIndex = signal(0);

  newTestimonial = { name: '', service: '', text: '', rating: 5 };

  baseTestimonials: Testimonial[] = [
    {
      name: 'María González',
      service: 'Blanqueamiento Dental',
      text: 'Increíble resultado. Mi sonrisa está 8 tonos más blanca y el proceso fue completamente sin dolor. La Dra. Ramírez es muy profesional y amable.',
      rating: 5,
      avatar: 'https://i.pravatar.cc/80?img=47',
    },
    {
      name: 'Carlos Mendoza',
      service: 'Implante Dental',
      text: 'Después de perder un diente, tenía mucho miedo de los implantes. La doctora me explicó todo con paciencia. Hoy nadie nota que es un implante.',
      rating: 5,
      avatar: 'https://i.pravatar.cc/80?img=12',
    },
    {
      name: 'Laura Jiménez',
      service: 'Ortodoncia Invisalign',
      text: 'Llevé los alineadores 14 meses y el cambio es espectacular. Súper cómodos, casi invisibles y los chequeos siempre puntuales.',
      rating: 5,
      avatar: 'https://i.pravatar.cc/80?img=32',
    },
    {
      name: 'Roberto Sánchez',
      service: 'Limpieza Dental',
      text: 'La limpieza más completa que he tenido. El consultorio es moderno e impecable. Definitivamente mi dentista de cabecera.',
      rating: 5,
      avatar: 'https://i.pravatar.cc/80?img=68',
    },
  ];

  testimonials = signal<Testimonial[]>([]);

  ngOnInit() {
    const saved = this.loadFromStorage();
    this.testimonials.set([...this.baseTestimonials, ...saved]);
  }

  private loadFromStorage(): Testimonial[] {
    const raw = localStorage.getItem(this.STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }

  private saveToStorage(testimonials: Testimonial[]) {
    const userAdded = testimonials.filter(t => t.isUserAdded);
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(userAdded));
  }

  submitTestimonial() {
    if (!this.newTestimonial.name || !this.newTestimonial.text) return;

    const t: Testimonial = {
      ...this.newTestimonial,
      avatar: `https://i.pravatar.cc/80?u=${this.newTestimonial.name}`,
      isUserAdded: true,
    };

    const updated = [...this.testimonials(), t];
    this.testimonials.set(updated);
    this.saveToStorage(updated);
    this.formSubmitted.set(true);
    this.newTestimonial = { name: '', service: '', text: '', rating: 5 };

    setTimeout(() => {
      this.formSubmitted.set(false);
      this.showForm.set(false);
    }, 3000);
  }

  setRating(r: number) {
    this.newTestimonial.rating = r;
  }

  getStars(n: number) {
    return Array(n).fill(0);
  }

  prev() {
    this.activeIndex.update(v => (v > 0 ? v - 1 : this.testimonials().length - 1));
  }

  next() {
    this.activeIndex.update(v => (v < this.testimonials().length - 1 ? v + 1 : 0));
  }
}
