import { AsyncPipe, NgClass } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { Letter, WordleService } from '../../services/wordle.service';
import { Observable, map, of, tap } from 'rxjs';
import { SocketService } from '../../services/websocket.service';

@Component({
  selector: 'wordley-keyboard',
  standalone: true,
  templateUrl: './wordley-keyboard.component.html',
  styleUrl: './wordley-keyboard.component.scss',
  imports: [NgClass, AsyncPipe],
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
      map((letters: Letter[]) => this.wordleService.setKeyboardLayout(letters))
    );
  }
}
