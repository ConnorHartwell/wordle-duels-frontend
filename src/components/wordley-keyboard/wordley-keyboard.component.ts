import { AsyncPipe } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import {
  Letter,
  LetterColor,
  WordleService,
} from '../../services/wordle.service';
import { Observable, map, of, tap } from 'rxjs';
import { SocketService } from '../../services/websocket.service';
import { WordleLetterComponent } from '../wordle-letter/wordle-letter.component';

@Component({
  selector: 'wordley-keyboard',
  standalone: true,
  templateUrl: './wordley-keyboard.component.html',
  styleUrl: './wordley-keyboard.component.scss',
  imports: [AsyncPipe, WordleLetterComponent],
})
export class WordleyKeyboardComponent implements OnInit {
  keyboardLayout$: Observable<Letter[][]> = of([] as Letter[][]);

  constructor(
    private socketService: SocketService,
    private wordleService: WordleService
  ) {}

  ngOnInit(): void {
    console.log('init');
    this.keyboardLayout$ = this.socketService.keyboardState$.pipe(
      tap((keyboardMap) => console.log(keyboardMap)),
      map((keyboardMap: Map<string, LetterColor>) =>
        this.wordleService.setKeyboardLayout(keyboardMap)
      )
    );
  }
}
