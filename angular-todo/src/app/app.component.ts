import { Component, computed, effect, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgFor, NgIf } from '@angular/common';

type Filter = 'all' | 'active' | 'completed';
interface Task {
  id: number;
  title: string;
  done: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'Angular Todo';
  newTask = '';
  filter: Filter = 'all';
  tasks = signal<Task[]>([
    { id: 1, title: 'Опанувати Angular CLI', done: false },
    { id: 2, title: 'Додати фільтри', done: false },
    { id: 3, title: 'Зробити стилізацію', done: true }
  ]);

  visibleTasks = computed(() => {
    const list = this.tasks();
    switch (this.filter) {
      case 'active':
        return list.filter(t => !t.done);
      case 'completed':
        return list.filter(t => t.done);
      default:
        return list;
    }
  });

  pendingCount = computed(() => this.tasks().filter(t => !t.done).length);

  constructor() {
    // Автозбереження у localStorage
    effect(() => {
      localStorage.setItem('angular-todo', JSON.stringify(this.tasks()));
    });
    const saved = localStorage.getItem('angular-todo');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Task[];
        this.tasks.set(parsed);
      } catch (e) {
        console.warn('Не вдалося розібрати localStorage', e);
      }
    }
  }

  addTask(): void {
    const title = this.newTask.trim();
    if (!title) return;
    const id = Date.now();
    this.tasks.update(list => [{ id, title, done: false }, ...list]);
    this.newTask = '';
  }

  toggle(task: Task): void {
    this.tasks.update(list => list.map(t => t.id === task.id ? { ...t, done: !t.done } : t));
  }

  remove(task: Task): void {
    this.tasks.update(list => list.filter(t => t.id !== task.id));
  }

  clearCompleted(): void {
    this.tasks.update(list => list.filter(t => !t.done));
  }

  setFilter(f: Filter): void {
    this.filter = f;
  }
}
