import { CommonModule } from '@angular/common';
import { compileComponentClassMetadata } from '@angular/compiler';
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Location } from '@angular/common';

@Component({
  selector: 'app-generador-de-qr',
  imports: [CommonModule, FormsModule],
  templateUrl: './generador-de-qr.html',
  styleUrl: './generador-de-qr.css',
})
export class GeneradorDeQR {




  // QR generator state original
  qrNumbers = Array.from({ length: 9 }, (_, i) => i + 1);
  qrSelection = 'A1';
  qrIdentificadores = ['Campus-Lincoyan', 'Campus-Chinchorro', 'Campus-PuntaNorte'];
  qrIdentificador = this.qrIdentificadores[0];
  private Location = inject(Location)

  qrImageUrl: string | null = null;
  targetUrl: string | null = null;

  constructor() {}

  generarQR() {
    const estacionamiento = this.qrSelection || 'A1';
    const identificador = this.qrIdentificador || 'Campus-Lincoyan';

    // Construimos la URL de destino dentro de la app
    const base = window.location.origin;
    const path = '/bicicleta-estudiante-crear';
    const url = `${base}${path}?estacionamiento=${encodeURIComponent(estacionamiento)}&identificador=${encodeURIComponent(identificador)}`;

    this.targetUrl = url;

    // Usamos la API externa para crear la imagen del QR
    this.qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(url)}`;
  }

  copiarUrl() {
    if (!this.targetUrl) return;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(this.targetUrl);
    } else {
      const t = document.createElement('textarea');
      t.value = this.targetUrl;
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      document.body.removeChild(t);
    }
  }

    goBack() {
    try { this.Location.back(); } catch (e) { console.warn('goBack failed', e); }
  }

}

