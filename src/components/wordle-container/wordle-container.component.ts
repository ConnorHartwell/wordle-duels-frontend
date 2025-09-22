import { Component, Input } from '@angular/core';
import { WordleLetter } from '../../services/wordle.service';
import { WordleLetterComponent } from '../wordle-letter/wordle-letter.component';

@Component({
  selector: 'wordle-container',
  templateUrl: './wordle-container.component.html',
  styleUrl: './wordle-container.component.scss',
  standalone: true,
  imports: [WordleLetterComponent],
})
export class WordleContainerComponent {
  @Input({ required: true }) public letters: WordleLetter[];
}
