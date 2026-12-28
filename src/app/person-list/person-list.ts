import { Component, signal } from '@angular/core';
import { Person as appPerson } from '../person/person';
@Component({
  selector: 'app-person-list',
  imports: [appPerson],
  templateUrl: './person-list.html',
  styleUrl: './person-list.scss',
})
export class PersonList {
  persons = signal([
    { name: 'John Doe', age: 30 },
    { name: 'Jane Smith', age: 25 },
    { name: 'Alice Johnson', age: 35 },
  ]);
}