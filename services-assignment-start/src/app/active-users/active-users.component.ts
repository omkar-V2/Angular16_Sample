import { Component, EventEmitter, Input, Output } from '@angular/core';
import { UserService } from '../user.service';
import { CounterService } from '../counter.service';

@Component({
  selector: 'app-active-users',
  templateUrl: './active-users.component.html',
  styleUrls: ['./active-users.component.css'],
})
export class ActiveUsersComponent {
  // @Input() users: string[];
  // @Output() userSetToInactive = new EventEmitter<number>();

  // onSetToInactive(id: number) {
  //   this.userSetToInactive.emit(id);
  // }

  constructor(private userService: UserService, private counterService: CounterService) {}
  users = this.userService.activeUsers;

  onSetToInactive(id: number) {
    this.counterService.incrementActiveToInactive();
    this.userService.onSetToInactive(id);
  }
}
