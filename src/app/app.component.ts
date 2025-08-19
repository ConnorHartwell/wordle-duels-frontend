import { Component, OnInit } from '@angular/core';
import { WordleContainerComponent } from '../wordle-container/wordle-container.component';
import { FormsModule } from '@angular/forms';
import {
  Letter,
  WordleLetter,
  WordleService,
} from '../services/wordle.service';
import { WordleyKeyboardComponent } from '../wordley-keyboard/wordley-keyboard.component';
import { SocketService } from '../services/websocket.service';
import { Observable, of, tap } from 'rxjs';
import { AsyncPipe } from '@angular/common';
import { ChatBoxComponent } from '../chat-box/chat-box.component';

@Component({
  selector: 'app-root',
  providers: [WordleService, SocketService],
  imports: [
    AsyncPipe,
    WordleContainerComponent,
    FormsModule,
    WordleyKeyboardComponent,
    ChatBoxComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent implements OnInit {
  title = 'con-chat-client';
  currentWord$: Observable<WordleLetter[]> = of([] as WordleLetter[]);
  previousGuesses: Observable<WordleLetter[][]> = of([] as WordleLetter[][]);

  constructor(private socketService: SocketService) {}

  ngOnInit(): void {
    this.currentWord$ = this.socketService.wordleState$;
    this.previousGuesses = this.socketService.previousGuesses$;
  }
}
