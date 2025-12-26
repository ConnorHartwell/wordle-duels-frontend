import {
  Component,
  OnInit,
  inject,
  HostListener,
  signal,
  computed,
  WritableSignal,
  Signal,
} from '@angular/core';
import { WordleLetter, WordleService } from '../../services/wordle.service';
import { SocketService, PlayerScore } from '../../services/websocket.service';
import { WordleContainerComponent } from '../wordle-container/wordle-container.component';
import { FormsModule } from '@angular/forms';
import { WordleyKeyboardComponent } from '../wordley-keyboard/wordley-keyboard.component';
import { ChatBoxComponent } from '../chat-box/chat-box.component';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'turdle-room',
  providers: [WordleService, SocketService],
  imports: [
    WordleContainerComponent,
    FormsModule,
    WordleyKeyboardComponent,
  ],
  templateUrl: './turdle-room.component.html',
  host: {
    class: 'h-full',
  },
  styleUrl: './turdle-room.component.scss',
})
export class TurdleRoom implements OnInit {
  private route = inject(ActivatedRoute);

  currentWord: Signal<WordleLetter[]>;
  hasCurrentWord: Signal<boolean>;
  lastGuess: Signal<WordleLetter[]>;
  player1Guesses: Signal<WordleLetter[][]>;
  player2Guesses: Signal<WordleLetter[][]>;
  scores: Signal<PlayerScore[]>;
  gameWon: Signal<boolean>;
  localInput = signal<WordleLetter[]>([]);
  lastPressedKey = signal<string>('');
  shouldShake = false;
  currentUserName = signal<string>('');
  myName: Signal<string>;
  otherName: Signal<string>;
  myGuesses: Signal<WordleLetter[][]>;
  otherGuesses: Signal<WordleLetter[][]>;

  constructor(
    private socketService: SocketService,
    private router: Router,
    private wordleService: WordleService
  ) {
    this.currentWord = this.socketService.wordleState;
    this.hasCurrentWord = computed(() =>
      this.currentWord().some((l) => l.character.trim() !== '')
    );
    this.lastGuess = this.socketService.lastGuess;
    this.player1Guesses = this.socketService.player1Guesses;
    this.player2Guesses = this.socketService.player2Guesses;
    this.scores = this.socketService.scores;
    this.gameWon = this.socketService.gameWon;
    this.localInput.set(this.wordleService.getDefaultLetters());

    // Determine which player is "me" vs "other"
    this.myName = computed(() => {
      const player1 = this.scores()[0]?.username;
      const player2 = this.scores()[1]?.username;
      const currentUser = this.currentUserName();

      if (player1 === currentUser) return player1 || 'You';
      if (player2 === currentUser) return player2 || 'You';
      return player1 || 'You';
    });

    this.otherName = computed(() => {
      const player1 = this.scores()[0]?.username;
      const player2 = this.scores()[1]?.username;
      const currentUser = this.currentUserName();

      if (player1 === currentUser) return player2 || 'Opponent';
      if (player2 === currentUser) return player1 || 'Opponent';
      return player2 || 'Opponent';
    });

    this.myGuesses = computed(() => {
      const player1 = this.scores()[0]?.username;
      const currentUser = this.currentUserName();

      if (player1 === currentUser) return this.player1Guesses();
      return this.player2Guesses();
    });

    this.otherGuesses = computed(() => {
      const player1 = this.scores()[0]?.username;
      const currentUser = this.currentUserName();

      if (player1 === currentUser) return this.player2Guesses();
      return this.player1Guesses();
    });
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      if (!params['name'] || !params['roomCode']) {
        this.router.navigateByUrl('/');
      }
      this.currentUserName.set(params['name']);
      this.socketService.joinRoom(params['name'], params['roomCode']);
    });
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboardEvent(event: KeyboardEvent): void {
    const key = event.key.toLowerCase();

    if (key === 'enter') {
      this.handleKeyInput('↵');
    } else if (key === 'backspace') {
      this.handleKeyInput('⌫');
    } else if (key.length === 1 && key >= 'a' && key <= 'z') {
      this.handleKeyInput(key);
    }
  }

  handleKeyInput(key: string): void {
    const currentInput = this.localInput();

    if (key === '↵') {
      // Submit guess if exactly 5 letters
      const guess = currentInput.map((l) => l.character).join('');
      if (guess.length === 5) {
        this.socketService.sendMessageToServer(guess);
        this.localInput.set(this.wordleService.getDefaultLetters());
      } else {
        // Trigger shake animation
        this.shouldShake = true;
        setTimeout(() => (this.shouldShake = false), 400);
      }
      this.lastPressedKey.set(key);
    } else if (key === '⌫') {
      // Remove last character
      const lastFilledIndex = currentInput.findIndex((l) => !l.character);
      const indexToRemove = lastFilledIndex === -1 ? 4 : lastFilledIndex - 1;

      if (indexToRemove >= 0) {
        const newInput = [...currentInput];
        newInput[indexToRemove] = {
          character: '',
          color: 'white',
          index: indexToRemove,
        };
        this.localInput.set(newInput);
      }
      this.lastPressedKey.set(key);
    } else {
      // Add letter if less than 5 characters
      const firstEmptyIndex = currentInput.findIndex((l) => !l.character);

      if (firstEmptyIndex !== -1) {
        const newInput = [...currentInput];
        newInput[firstEmptyIndex] = {
          character: key,
          color: 'white',
          index: firstEmptyIndex,
        };
        this.localInput.set(newInput);
        this.lastPressedKey.set(key);
      }
    }
  }
}
