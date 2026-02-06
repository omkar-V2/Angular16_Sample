import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { TodoService, Todo } from "../todo.service";
import { TodoFormComponent } from "../todo-form/todo-form.component";
import { FormsModule } from "@angular/forms";
import { TodolistItemComponent } from "./todolist-item/todolist-item.component";

@Component({
  selector: "app-todo-list",
  standalone: true,
  imports: [
    CommonModule,
    TodoFormComponent,
    FormsModule,
    TodolistItemComponent,
  ],
  templateUrl: "./todo-list.component.html",
  styleUrls: ["./todo-list.component.css"],
})
export class TodoListComponent {
  todos: Todo[] = [];
  filteredTodos: Todo[] = [];
  selectedTodo: Todo | null = null;
  isEditing: boolean = false;
  showOnlyCompleted: boolean = false;

  constructor(private todoService: TodoService) {
    this.todoService.todos$.subscribe((todos) => {
      this.todos = todos;
      this.applyFilter();
    });
  }

  toggleCompletion(todo: Todo) {
    this.todoService.toggleCompletion(todo.id);
  }

  deleteTodo(todo: Todo) {
    this.todoService.deleteTodo(todo.id);
  }

  editTodo(todo: Todo) {
    this.selectedTodo = { ...todo };
    this.isEditing = true;
  }

  viewTodoDetails(todo: Todo) {
    this.selectedTodo = todo;
    console.log("Viewing details for todo:", this.selectedTodo);
    this.isEditing = false;
  }

  saveTodo(taskData: { title: string; completed: boolean }) {
    if (this.selectedTodo) {
      this.selectedTodo.title = taskData.title;
      this.selectedTodo.completed = taskData.completed;
      console.log("Saving todo:", this.selectedTodo);
      this.todoService.updateTodo(this.selectedTodo);
      this.closeModal();
    }
  }

  closeModal() {
    this.selectedTodo = null;
  }

  toggleFilter() {
    this.showOnlyCompleted = !this.showOnlyCompleted;
    this.applyFilter();
  }

  applyFilter() {
    this.filteredTodos = this.showOnlyCompleted
      ? this.todos.filter((todo) => todo.completed)
      : this.todos;
  }
}
