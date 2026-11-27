import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PanierService } from '../panier.service';

@Component({
  selector: 'app-panier',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './panier.html',
  styleUrl: './panier.css'
})
export class PanierComponent {
  // ── Injection du service partagé PanierService ──
  panierService = inject(PanierService);

  // ── Liaison directe avec les signals du service ──
  items      = this.panierService.cartItems;
  totalItems = this.panierService.totalItems;
  totalPrice = this.panierService.totalPrice;

  increment(id: number) {
    this.panierService.increment(id);
  }

  decrement(id: number) {
    this.panierService.decrement(id);
  }

  remove(id: number) {
    this.panierService.remove(id);
  }

  clear() {
    this.panierService.clear();
  }
}
