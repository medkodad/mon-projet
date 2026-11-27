export interface Produit {
  id: number;
  name: string;
  price: number;
  category: string;
  stock: number;
  image: string;
  description: string;
}

// Alias pour compatibilité
export type Product = Produit;

export interface CartItem {
  product: Produit;
  quantity: number;
}
