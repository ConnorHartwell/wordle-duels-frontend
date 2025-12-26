import { Component, Input, Output, EventEmitter, computed, effect } from '@angular/core';
import {
  Letter,
  LetterColor,
  WordleService,
} from '../../services/wordle.service';
import { SocketService } from '../../services/websocket.service';
import { WordleLetterComponent } from '../wordle-letter/wordle-letter.component';

@Component({
  selector: 'wordley-keyboard',
  standalone: true,
  templateUrl: './wordley-keyboard.component.html',
  styleUrl: './wordley-keyboard.component.scss',
  imports: [WordleLetterComponent],
})
export class WordleyKeyboardComponent {
  @Input() lastPressedKey: string = '';
  @Output() keyClick = new EventEmitter<string>();
  keyboardLayout = computed(() =>
    this.wordleService.setKeyboardLayout(this.socketService.keyboardState())
  );
  animatingKey: string | null = null;

  constructor(
    private socketService: SocketService,
    private wordleService: WordleService
  ) {
    effect(() => {
      const key = this.lastPressedKey;
      if (key) {
        this.animatingKey = key;
        setTimeout(() => this.animatingKey = null, 150);
      }
    });
  }

  onKeyClick(key: string): void {
    this.keyClick.emit(key);
  }
}
