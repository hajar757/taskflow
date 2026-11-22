import { Component, computed, effect, signal } from '@angular/core';
import { Article } from '../models/article.model';
import { Task } from '../models/task';

@Component({
  selector: 'app-courses',
  standalone: true,
  imports: [],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses {
  articles = signal<Article[]>([
    { id: 1, title: 'Course 1', bought: false },
    { id: 2, title: 'Course 2', bought: true },
    { id: 3, title: 'Course 3', bought: false },
  ]);

  new = signal('');

  availableArticles = computed(() => this.articles().filter(article => !article.bought));

  emptyStock = computed(() => this.availableArticles().length === 0);

 
  tasks = signal<Task[]>([]);

  count = computed(() => this.tasks().length);

  private nextTaskId = 1;

  add(task: Task) {
    this.tasks.update(items => [...items, task]);
  }

  clear() {
    this.tasks.set([]);
  }

  addOnClick() {
    this.add({
      id: this.nextTaskId,
      title: `Tâche ${this.nextTaskId}`,
      date: new Date().toISOString().slice(0, 10),
    });
    this.nextTaskId++;
  }

  
  addWithPush() {
    this.tasks().push({
      id: this.nextTaskId,
      title: `Tâche ${this.nextTaskId} (push)`,
      date: new Date().toISOString().slice(0, 10),
    });
    this.nextTaskId++;
  }

  constructor() {
    effect(() => {
      console.log('Available articles:', this.availableArticles());
    });
  }

  addArticle() {
    const nom = this.new().trim();
    if (!nom) return;
    const nextId = Math.max(0, ...this.articles().map(a => a.id)) + 1;
    this.articles.update(articles => [...articles, { id: nextId, title: nom, bought: false }]);
    this.new.set('');
  }

  emptyArticles() {
    this.articles.set([]);
  }

  deleteArticle(articleId: number) {
    this.articles.update(articles => articles.filter(article => article.id !== articleId));
  }
}