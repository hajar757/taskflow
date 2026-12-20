import { Component, input, model } from '@angular/core';

@Component({
  selector: 'app-text-field',
  standalone: true,
  templateUrl: './text-field.html',
  styleUrl: './text-field.css'
})
export class TextField {

  value = model('');

  label = input.required<string>();

  type = input<'text' | 'email'>('text');

  placeholder = input('');
}