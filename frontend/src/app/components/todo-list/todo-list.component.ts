import { Component, OnInit } from '@angular/core';
import { CommonModule, NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from '../../services/todo.service';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-todo-list',
  standalone: true,
  imports: [CommonModule, NgFor, NgIf, FormsModule],
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
  todos: Todo[] = [];
  newTodo: Todo = { title: '', description: '', completed: false };
  editingTodoId: number | null = null;

  constructor(private todoService: TodoService) { }

  ngOnInit(): void {
    this.loadTodos();
  }

  loadTodos(): void {
    this.todoService.getTodos().subscribe({
      next: (data) => {
        this.todos = data;
      },
      error: (error) => {
        console.error('Error loading todos:', error);
      }
    });
  }

  addTodo(): void {
    if (this.newTodo.title.trim()) {
      this.todoService.createTodo(this.newTodo).subscribe({
        next: (todo) => {
          this.todos.push(todo);
          this.newTodo = { title: '', description: '', completed: false };
        },
        error: (error) => {
          console.error('Error adding todo:', error);
        }
      });
    }
  }

  updateTodo(todo: Todo): void {
    if (todo.id) {
      this.todoService.updateTodo(todo.id, todo).subscribe({
        next: (updated) => {
          const index = this.todos.findIndex(t => t.id === todo.id);
          if (index > -1) {
            this.todos[index] = updated;
          }
          this.editingTodoId = null;
        },
        error: (error) => {
          console.error('Error updating todo:', error);
        }
      });
    }
  }

  deleteTodo(id: number): void {
    this.todoService.deleteTodo(id).subscribe({
      next: () => {
        this.todos = this.todos.filter(t => t.id !== id);
      },
      error: (error) => {
        console.error('Error deleting todo:', error);
      }
    });
  }

  toggleTodo(todo: Todo): void {
    todo.completed = !todo.completed;
    this.updateTodo(todo);
  }

  startEditing(id: number): void {
    this.editingTodoId = id;
  }

  cancelEditing(): void {
    this.editingTodoId = null;
  }
}
