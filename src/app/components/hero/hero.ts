import { Component, OnInit } from '@angular/core';
import { StorageService } from '../../services/storage';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements OnInit {
  isFirstVisit = true;

  constructor(private storage: StorageService) {}

  ngOnInit() {
    this.isFirstVisit = !this.storage.hasVisited();
    this.storage.markVisited();
  }

  scrollToCita() {
    document.querySelector('#cita')?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToServicios() {
    document.querySelector('#servicios')?.scrollIntoView({ behavior: 'smooth' });
  }
}
