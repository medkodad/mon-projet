import { Component, signal, computed } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { ColorPipe } from '../pipe/color-pipe';

export interface TaskItem {
  id: number;
  title: string;
  date: Date;
}

@Component({
  selector: 'app-task',
  imports: [DatePipe, UpperCasePipe, ColorPipe],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  private nextId = 1;
  title = 'TaskFlow — Mes Tâches';
  canDelete = false;

  tasks = signal<TaskItem[]>([]);
  count = computed(() => this.tasks().length);

  rename() {
    this.title = 'Tâches Renommées';
    this.canDelete = true;
  }

  deleteTitle() {
    this.title = '';
    this.canDelete = false;
  }

  addTask() {
    const sampleTitle = this.tasks().length % 2 === 0 ? 'Court' : 'Tâche super longue';
    const newItem: TaskItem = {
      id: this.nextId++,
      title: sampleTitle,
      date: new Date(),
    };
    this.tasks.update((items) => [...items, newItem]);
  }

  removeTask(id: number) {
    this.tasks.update((items) => items.filter((t) => t.id !== id));
  }

  deleteAllTask() {
    this.tasks.set([]);
    this.nextId = 1;
  }
}
