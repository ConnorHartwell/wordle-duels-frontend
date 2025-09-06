import { Component, Input } from '@angular/core';
import { WordleLetter } from '../../services/wordle.service';
import { NgClass, NgIf } from '@angular/common';

@Component({
  selector: 'wordle-container',
  templateUrl: './wordle-container.component.html',
  styleUrl: './wordle-container.component.scss',
  standalone: true,
  imports: [NgClass, NgIf],
})
export class WordleContainerComponent {
  @Input({ required: true }) public letters: WordleLetter[];
}
