import { Component, OnInit } from '@angular/core';
import { WordleComponent } from '../wordle/wordle.component';
import { FormsModule } from '@angular/forms';
import { Letter, WordleLetter, WordleService } from '../services/wordle.service';
import { WordleyKeyboardComponent } from '../wordley-keyboard/wordley-keyboard.component';
import { SocketService } from '../services/websocket.service';
import { Observable, of, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  providers: [WordleService, SocketService],
  imports: [AsyncPipe, WordleComponent, FormsModule, WordleyKeyboardComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  title = 'con-chat-client';
  currentWord$: Observable<WordleLetter[]> = of([] as WordleLetter[])
  textInput = ''
  keyboardLayout$: Observable<Letter[][]> = of([] as Letter[][])
        
  constructor(
    private wordleService: WordleService,
    private socketService: SocketService) {}

    ngOnInit(): void {
      this.currentWord$ = this.socketService.wordleState$
      this.keyboardLayout$ = this.socketService.keyboardState$.pipe(tap(x => console.log(x)))

    }
  handleKeyPress(key: KeyboardEvent) {
    if(key.code === "Enter") {
      this.socketService.sendMessageToServer(this.textInput.toUpperCase());
      this.textInput = ""
    }
  }
}
