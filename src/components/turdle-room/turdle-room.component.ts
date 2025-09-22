import { Component, OnInit, inject } from '@angular/core';
import { WordleLetter, WordleService } from '../../services/wordle.service';
import { SocketService, PlayerScore } from '../../services/websocket.service';
import { AsyncPipe } from '@angular/common';
import { WordleContainerComponent } from '../wordle-container/wordle-container.component';
import { FormsModule } from '@angular/forms';
import { WordleyKeyboardComponent } from '../wordley-keyboard/wordley-keyboard.component';
import { ChatBoxComponent } from '../chat-box/chat-box.component';
import { ScoreboardComponent } from '../scoreboard/scoreboard.component';
import { Observable, of } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'turdle-room',
  providers: [WordleService, SocketService],
  imports: [
    AsyncPipe,
    WordleContainerComponent,
    FormsModule,
    WordleyKeyboardComponent,
    ChatBoxComponent,
    ScoreboardComponent,
  ],
  templateUrl: './turdle-room.component.html',
  host: {
    class: 'h-full',
  },
  styleUrl: './turdle-room.component.scss',
})
export class TurdleRoom implements OnInit {
  private route = inject(ActivatedRoute);

  currentWord$: Observable<WordleLetter[]> = of([] as WordleLetter[]);
  lastGuess$: Observable<WordleLetter[]> = of([] as WordleLetter[]);
  previousGuesses$: Observable<WordleLetter[][]> = of([] as WordleLetter[][]);
  scores$: Observable<PlayerScore[]> = of([] as PlayerScore[]);

  constructor(private socketService: SocketService, private router: Router) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      if (!params['name'] || !params['roomCode']) {
        this.router.navigateByUrl('/');
      }
      this.socketService.joinRoom(params['name'], params['roomCode']);
    });
    this.currentWord$ = this.socketService.wordleState$;
    this.lastGuess$ = this.socketService.lastGuess$;
    this.previousGuesses$ = this.socketService.previousGuesses$;
    this.scores$ = this.socketService.scores$;
  }
}
