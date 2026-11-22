import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  title = 'TaskFlow';
  canDelete = false;

  rename() {
    this.title = 'Mes tâches';
  }

  toggleDelete() {
    this.canDelete = !this.canDelete;
  }
}