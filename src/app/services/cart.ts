import { Injectable, signal, computed } from '@angular/core';

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {

  // Liste des produits dans le panier
  private cart = signal<Product[]>([]);

  // Lire les produits du panier
  readonly products = this.cart.asReadonly();

  // Première propriété calculée : nombre de produits
  readonly count = computed(() => this.cart().length);

  // Deuxième propriété calculée : prix total
  readonly total = computed(() =>
    this.cart().reduce((sum, product) => sum + product.price, 0)
  );

  // Ajouter un produit
  addProduct(product: Product) {
    this.cart.update(products => [...products, product]);
  }

  // Supprimer un produit
  removeProduct(id: number) {
    this.cart.update(products =>
      products.filter(product => product.id !== id)
    );
  }

  // Vider le panier
  clearCart() {
    this.cart.set([]);
  }
}