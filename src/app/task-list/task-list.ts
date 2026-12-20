import { Component } from '@angular/core';

interface Task {
  id: number;
  title: string;
}

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})

export class TaskList {

  tasks: Task[] = [
    { id: 1, title: 'Lire le cours Angular' },
    { id: 2, title: 'Installer Angular CLI' },
    { id: 3, title: 'Créer TaskFlow' }
  ];

  clearTasks() {
    this.tasks = [];
  }

  addTask() {
    const newTask: Task = {
      id: Date.now(),
      title: 'Nouvelle tâche'
    };

    this.tasks = [...this.tasks, newTask];
  }

}