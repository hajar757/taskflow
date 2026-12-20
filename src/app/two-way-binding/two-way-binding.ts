import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TextField } from '../text-field/text-field';
import { Rating } from '../rating/rating';

@Component({
  selector: 'app-two-way-binding',
  standalone: true,
  imports: [FormsModule, TextField, Rating],
  templateUrl: './two-way-binding.html',
  styleUrl: './two-way-binding.css'
})
export class TwoWayBinding {

  name = signal('');
  email = signal('');

  city = '';

  query = signal('');

  // Note synchronisée avec le composant enfant
  note = signal(0);

}