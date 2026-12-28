import { Component, inject } from '@angular/core';
import { Catalogue } from './catalogue/catalogue';
import { TwoWayBinding } from './two-way-binding/two-way-binding';
import { PersonList } from './person-list/person-list';
import { CartService } from './services/cart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Catalogue, TwoWayBinding, PersonList],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  cartService = inject(CartService);
}