import { Component, signal, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Produit } from '../produit.model';
import { PanierService } from '../panier.service';
import { ProductComponent } from '../product/product';

@Component({
  selector: 'app-catalogue',
  imports: [FormsModule, ProductComponent],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css'
})
export class Catalogue {
  // ── Injection du service partagé ──
  panierService = inject(PanierService);

  // ── Liste des produits du catalogue ──
  products = signal<Produit[]>([
    { id: 1, name: 'Laptop Pro',         price: 1299, category: 'Informatique', stock: 5,  image: '💻', description: 'Processeur i9, 32 Go RAM, SSD 1 To' },
    { id: 2, name: 'Souris Ergonomique', price: 49,   category: 'Informatique', stock: 20, image: '🖱️', description: 'Sans-fil, autonomie 12 mois'          },
    { id: 3, name: 'Écran 4K 27"',       price: 399,  category: 'Informatique', stock: 8,  image: '🖥️', description: 'IPS, 144 Hz, HDR400'                  },
    { id: 4, name: 'Clavier Mécanique',  price: 89,   category: 'Informatique', stock: 15, image: '⌨️', description: 'Switches Blue, rétroéclairé RGB'       },
    { id: 5, name: 'Casque Studio',      price: 199,  category: 'Audio',        stock: 10, image: '🎧', description: 'Réduction de bruit active, Hi-Fi'       },
    { id: 6, name: 'Webcam HD',          price: 79,   category: 'Accessoires',  stock: 0,  image: '📷', description: '1080p 60fps, micro intégré'             },
  ]);

  // ── Filtres de recherche ──
  searchTerm  = signal('');
  selectedCat = signal('Toutes');

  categories = computed(() => {
    const cats = [...new Set(this.products().map(p => p.category))];
    return ['Toutes', ...cats];
  });

  filtered = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const cat  = this.selectedCat();
    return this.products().filter(p =>
      (cat === 'Toutes' || p.category === cat) &&
      p.name.toLowerCase().includes(term)
    );
  });

  // ── Réception de l'event (addToCart) émis par le composant enfant ProductComponent ──
  onAddToCart(product: Produit) {
    this.panierService.addToCart(product);
  }

  updateSearch(val: string) { this.searchTerm.set(val); }
  updateCat(val: string)    { this.selectedCat.set(val); }
}
