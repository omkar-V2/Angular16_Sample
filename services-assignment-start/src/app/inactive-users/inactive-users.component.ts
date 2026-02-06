import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UserService } from '../user.service';
import { CounterService } from '../counter.service';

@Component({
  selector: 'app-inactive-users',
  templateUrl: './inactive-users.component.html',
  styleUrls: ['./inactive-users.component.css'],
})
export class InactiveUsersComponent {
  // @Input() users: string[];
  // @Output() userSetToActive = new EventEmitter<number>();

  // onSetToActive(id: number) {
  //   this.userSetToActive.emit(id);
  // }

  constructor(
    private userService: UserService,
    private counterService: CounterService,
  ) {}
  users = this.userService.inactiveUsers;

  onSetToActive(id: number) {
    this.counterService.incrementInactiveToActive();
    this.userService.onSetToActive(id);
  }
}
