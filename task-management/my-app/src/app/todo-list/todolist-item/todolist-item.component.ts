import { CommonModule } from "@angular/common";
import {
  Component,
  computed,
  EventEmitter,
  Input,
  output,
  Output,
  signal,
  SimpleChanges,
} from "@angular/core";
import { Todo } from "../../todo.service";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-todolist-item",
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: "./todolist-item.component.html",
  styleUrl: "./todolist-item.component.css",
})
export class TodolistItemComponent {
  @Output() close = new EventEmitter<void>();
  save = output<{ title: string; completed: boolean }>();
  @Input() todo!: Todo;
  @Input() isEditing!: boolean;
  // Local editable copy
  selectedTodo!: Todo;
  // Local editable copy (auto updates when input changes)
  editableTask = signal<Todo>({
    title: "",
    completed: false,
    id: 0,
    createdDate: new Date(),
  });

  // constructor() {
  //   // reactively sync input -> local state
  //   computed(() => {
  //     this.editableTask.set({ ...this.todo });
  //   });
  // }

  ngOnChanges(changes: SimpleChanges) {
    if (changes["todo"] && this.todo) {
      // clone input to avoid mutation
      this.selectedTodo = { ...this.todo };
    }
  }

  onSave(title: string, completed: boolean) {
    this.save.emit({ title, completed });
  }
  onClose() {
    this.close.emit();
  }
}
