import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { GameControl } from './game-control/game-control';
import { EvenComponent } from './even-component/even.component';
import { OddComponent } from './odd-component/odd.component';

@NgModule({
  declarations: [AppComponent, GameControl, EvenComponent, OddComponent],
  imports: [BrowserModule, FormsModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
