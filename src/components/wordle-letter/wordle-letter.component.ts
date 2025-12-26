import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { NgClass } from '@angular/common';
import { Letter } from '../../services/wordle.service';

@Component({
  selector: 'wordle-letter',
  templateUrl: './wordle-letter.component.html',
  standalone: true,
  imports: [NgClass],
})
export class WordleLetterComponent implements OnChanges {
  @Input({ required: true }) public letter: Letter;

  public shouldFlip = false;
  public shouldPop = false;
  private previousColor: string = 'white';
  private previousCharacter: string = '';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['letter']) {
      const currentLetter = changes['letter'].currentValue;
      const previousLetter = changes['letter'].previousValue;

      // Trigger flip animation when color changes from white to another color
      if (previousLetter && currentLetter.color !== 'white' && previousLetter.color === 'white') {
        this.shouldFlip = true;
        setTimeout(() => this.shouldFlip = false, 600);
      }

      // Trigger pop animation when a character is typed
      if (previousLetter && currentLetter.character && !previousLetter.character) {
        this.shouldPop = true;
        setTimeout(() => this.shouldPop = false, 150);
      }
    }
  }
}