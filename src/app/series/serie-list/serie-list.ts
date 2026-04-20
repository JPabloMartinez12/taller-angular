import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Serie } from '../serie.model';

@Component({
  selector: 'app-serie-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './serie-list.html',
  styleUrl: './serie-list.css'
})
export class SerieList implements OnInit {
  series: Serie[] = [];
  selectedSerie: Serie | null = null;
  promedioTemporadas = 0;

  constructor(private cdr: ChangeDetectorRef) {}

  async ngOnInit(): Promise<void> {
    try {
      const response = await fetch(
        'https://gist.githubusercontent.com/josejbocanegra/8490b48961a69dcd2bfd8a360256d0db/raw/34ff30dbc32392a69eb0e08453a3fc975a3890f0/series.json'
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data: Serie[] = await response.json();
      this.series = data;
      this.calcularPromedio();

      console.log('Series cargadas:', this.series);

      this.cdr.detectChanges();
    } catch (error) {
      console.error('Error cargando series:', error);
    }
  }

  calcularPromedio(): void {
    if (this.series.length === 0) {
      this.promedioTemporadas = 0;
      return;
    }

    const suma = this.series.reduce((acc, serie) => acc + serie.seasons, 0);
    this.promedioTemporadas = suma / this.series.length;
  }

  seleccionarSerie(serie: Serie): void {
    this.selectedSerie = serie;
  }
}