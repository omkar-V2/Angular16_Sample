import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
 
export interface Todo {
  id: number;
  title: string;
  completed: boolean;
  createdDate: Date; // Added createdDate field
}
 
@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos: Todo[] = [];
  private todosSubject = new BehaviorSubject<Todo[]>(this.todos);
  todos$ = this.todosSubject.asObservable();
 
  addTodo(title: string) { // Updated method to accept title
    const newTodo: Todo = {
      id: Date.now(),
      title,
      completed: false,
      createdDate: new Date() // Set the current date as the created date
    };
    this.todos.push(newTodo);
    this.todosSubject.next(this.todos);
  }
 
  toggleCompletion(id: number) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      this.todosSubject.next(this.todos);
    }
  }
 
  deleteTodo(id: number) {
    this.todos = this.todos.filter(t => t.id !== id);
    this.todosSubject.next(this.todos);
  }
 
  updateTodo(updatedTodo: Todo) { // New method for updating a todo
    const index = this.todos.findIndex(t => t.id === updatedTodo.id);
    if (index !== -1) {
      this.todos[index] = updatedTodo;
      this.todosSubject.next(this.todos);
    }
  }
}