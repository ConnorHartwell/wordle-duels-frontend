import { Component, OnInit } from '@angular/core';
import { WordleContainerComponent } from '../wordle-container/wordle-container.component';
import { FormsModule } from '@angular/forms';
import { Letter, WordleLetter, WordleService } from '../services/wordle.service';
import { WordleyKeyboardComponent } from '../wordley-keyboard/wordley-keyboard.component';
import { SocketService } from '../services/websocket.service';
import { Observable, of, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  providers: [WordleService, SocketService],
  imports: [AsyncPipe, WordleContainerComponent, FormsModule, WordleyKeyboardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'con-chat-client';
  currentWord$: Observable<WordleLetter[]> = of([] as WordleLetter[])
  textInput = ''
  keyboardLayout$: Observable<Letter[][]> = of([] as Letter[][])
  previousGuesses: Observable<WordleLetter[][]> = of([] as WordleLetter[][])   

  constructor(
    private socketService: SocketService) {}

    ngOnInit(): void {
      this.currentWord$ = this.socketService.wordleState$
      this.keyboardLayout$ = this.socketService.keyboardState$
      this.previousGuesses = this.socketService.previousGuesses$
    }
  handleKeyPress(key: KeyboardEvent) {
    if(key.code === "Enter") {
      this.socketService.sendMessageToServer(this.textInput.toUpperCase());
      this.textInput = ""
    }
  }
}
