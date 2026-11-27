import { Component, input, output } from '@angular/core';
import { CurrencyPipe, UpperCasePipe } from '@angular/common';
import { Produit } from '../produit.model';

@Component({
  selector: 'app-product',
  imports: [CurrencyPipe, UpperCasePipe],
  templateUrl: './product.html',
  styleUrl: './product.css'
})
export class ProductComponent {
  // ── Input : données reçues du composant Parent (Catalogue) ──
  produit = input.required<Produit>();

  // ── Output : événement renvoyé vers le Parent ──
  addToCart = output<Produit>();

  onAdd() {
    if (this.produit().stock > 0) {
      this.addToCart.emit(this.produit());
    }
  }
}
