import { Component, Input } from '@angular/core';
import { WordleLetter } from '../../services/wordle.service';
import { NgClass } from '@angular/common';

@Component({
  selector: 'wordle-container',
  templateUrl: './wordle-container.component.html',
  styleUrl: './wordle-container.component.scss',
  standalone: true,
  imports: [NgClass],
})
export class WordleContainerComponent {
  @Input({ required: true }) public letters: WordleLetter[];
}
