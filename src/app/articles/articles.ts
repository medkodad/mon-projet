import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UpperCasePipe, DatePipe } from '@angular/common';
import { Article } from '../article.model';

@Component({
  selector: 'app-articles',
  imports: [FormsModule, UpperCasePipe, DatePipe],
  templateUrl: './articles.html',
  styleUrl: './articles.css'
})
export class Articles {

  articles = signal<Article[]>([
    { id: 1, title: 'Introduction aux Signals', completed: false, priority: 'high', dueDate: '2026-11-15' },
    { id: 2, title: 'Comprendre @for / @if', completed: true, priority: 'medium', dueDate: '2026-11-20' },
    { id: 3, title: 'Pipes de formatage', completed: false, priority: 'low', dueDate: '2026-11-25' },
  ]);

  count = computed(() => this.articles().length);
  doneCount = computed(() => this.articles().filter(a => a.completed).length);

  newTitle: string = '';
  newPriority: 'low' | 'medium' | 'high' = 'medium';
  newDueDate: string = '';

  add() {
    const title = this.newTitle.trim();
    if (!title) return;
    const next: Article = {
      id: Date.now(),
      title,
      completed: false,
      priority: this.newPriority,
      dueDate: this.newDueDate || undefined,
    };

    this.articles.update(items => [...items, next]);
    this.newTitle = '';
    this.newDueDate = '';
    this.newPriority = 'medium';
  }

  toggle(id: number) {
    this.articles.update(items =>
      items.map(a => a.id === id ? { ...a, completed: !a.completed } : a)
    );
  }

  remove(id: number) {
    this.articles.update(items => items.filter(a => a.id !== id));
  }

  clear() { this.articles.set([]); }
}
