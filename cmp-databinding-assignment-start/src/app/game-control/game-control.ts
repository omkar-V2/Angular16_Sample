import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-gamecontrol',
  standalone: false,
  templateUrl: './game-control.html',
  styleUrl: './game-control.css',
})
export class GameControl {
  @Output() intervalFired = new EventEmitter<number>();
  evenSeconds: number | null = null;
  oddSeconds: number | null = null;
  isGameRunning = false;
  private counter = 0;
  private intervalId: any;

  onStartGame() {
    // avoid multiple intervals
    if (this.intervalId) return;
    this.isGameRunning = true;
    console.log('Game Started');
    this.intervalId = setInterval(() => {
      this.counter++;

      if (this.counter % 2 === 0) {
        this.evenSeconds = this.counter;
      } else {
        this.oddSeconds = this.counter;
      }
      this.intervalFired.emit(this.counter);
      console.log('tick', this.counter);
    }, 1000);
  }

  onStopGame() {
    console.log('Game Stopped');
    clearInterval(this.intervalId);
    this.intervalId = null;
    this.isGameRunning = false;
  }

  ngOnDestroy() {
    this.onStopGame();
  }
}
