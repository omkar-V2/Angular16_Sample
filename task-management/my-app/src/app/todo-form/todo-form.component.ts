import { Component, ViewEncapsulation } from "@angular/core";
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from "@angular/forms";
import { TodoService } from "../todo.service";
import { CommonModule } from "@angular/common";

@Component({
  selector: "app-todo-form",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: "./todo-form.component.html",
  styleUrls: ["./todo-form.component.css"],
  encapsulation: ViewEncapsulation.None,
})
export class TodoFormComponent {
  todoForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private todoService: TodoService,
  ) {
    this.todoForm = this.fb.group({
      title: ["", Validators.required],
      description: [""],
    });
  }

  onSubmit() {
    if (this.todoForm.valid) {
      this.todoService.addTodo(this.todoForm.value.title);
      this.todoForm.reset();
    }
  }
}
