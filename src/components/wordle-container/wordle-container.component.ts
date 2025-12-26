import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { WordleLetter } from '../../services/wordle.service';
import { WordleLetterComponent } from '../wordle-letter/wordle-letter.component';

@Component({
  selector: 'wordle-container',
  templateUrl: './wordle-container.component.html',
  styleUrl: './wordle-container.component.scss',
  standalone: true,
  imports: [WordleLetterComponent],
})
export class WordleContainerComponent implements OnChanges {
  @Input({ required: true }) public letters: WordleLetter[];
  @Input() public shouldShake: boolean = false;
  @Input() public shouldBounce: boolean = false;

  public isShaking = false;
  public isBouncing = false;

  ngOnChanges(changes: SimpleChanges): void {
    // Trigger shake animation when shouldShake input changes to true
    if (changes['shouldShake'] && changes['shouldShake'].currentValue) {
      this.isShaking = true;
      setTimeout(() => this.isShaking = false, 400);
    }

    // Trigger bounce animation when shouldBounce input changes to true
    if (changes['shouldBounce'] && changes['shouldBounce'].currentValue) {
      this.isBouncing = true;
      setTimeout(() => this.isBouncing = false, 600);
    }
  }
}
