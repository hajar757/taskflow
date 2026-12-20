import { Component, input, output } from '@angular/core';
import { Product } from '../services/cart';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css'
})
export class ProductCard {

  product = input.required<Product>();

  addToCart = output<Product>();

  addProduct() {
    this.addToCart.emit(this.product());
  }
}