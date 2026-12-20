import { Component, inject } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { CartService, Product } from '../services/cart';

@Component({
  selector: 'app-catalogue',
  standalone: true,
  imports: [ProductCard],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.css'
})
export class Catalogue {

  cartService = inject(CartService);

  products: Product[] = [
    {
      id: 1,
      name: 'Ordinateur portable',
      price: 5000,
      image: 'https://placehold.co/300x200?text=Laptop'
    },
    {
      id: 2,
      name: 'Souris',
      price: 150,
      image: 'https://placehold.co/300x200?text=Mouse'
    },
    {
      id: 3,
      name: 'Clavier',
      price: 250,
      image: 'https://placehold.co/300x200?text=Keyboard'
    },
    {
      id: 4,
      name: 'Casque',
      price: 350,
      image: 'https://placehold.co/300x200?text=Headphones'
    }
  ];

  addProduct(product: Product) {
    this.cartService.addProduct(product);
  }

  removeProduct(id: number) {
    this.cartService.removeProduct(id);
  }

  clearCart() {
    this.cartService.clearCart();
  }
}