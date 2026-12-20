import { Component, model } from '@angular/core';

@Component({
  selector: 'app-rating',
  standalone: true,
  templateUrl: './rating.html',
  styleUrl: './rating.css'
})
export class Rating {

  // Valeur synchronisée avec le parent
  value = model(0);

  // Modifier la note
  select(n: number) {
    this.value.set(n);
  }
}