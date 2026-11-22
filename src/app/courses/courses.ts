import { Component, computed, signal } from '@angular/core';
import { Article } from '../models/article.model';   // adjust to your real file name

@Component({
  selector: 'app-courses',
  templateUrl: './courses.html',
  styleUrl: './courses.scss'
})
export class Courses {
  // --- Tasks part ---
  tasks = signal<{ id: number; title: string }[]>([]);
  count = computed(() => this.tasks().length);

  addOnClick() {
    const id = this.tasks().length + 1;
    this.tasks.update(items => [...items, { id, title: 'Tâche ' + id }]);
  }

  addWithPush() {
    // Bad practice on purpose (the "PIÈGE" in your course):
    // push changes the array but not the signal, so the view may not update.
    this.tasks().push({ id: this.tasks().length + 1, title: 'Avec push' });
  }

  clear() {
    this.tasks.set([]);
  }

  // --- Articles part ---
  newArticle = signal('');
  articles = signal<Article[]>([]);

  availableArticles = computed(() => this.articles().filter(a => !a.bought));
  emptyStock = computed(() => this.availableArticles().length === 0);

  addArticle() {
    const title = this.newArticle().trim();
    if (!title) return;
    this.articles.update(items => [
      ...items,
      { id: Date.now(), title, bought: false }
    ]);
    this.newArticle.set('');
  }

  deleteArticle(id: number) {
    this.articles.update(items => items.filter(a => a.id !== id));
  }

  emptyArticles() {
    this.articles.set([]);
  }
}