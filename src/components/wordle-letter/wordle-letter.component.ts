import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';
import { Letter } from '../../services/wordle.service';

@Component({
  selector: 'wordle-letter',
  templateUrl: './wordle-letter.component.html',
  standalone: true,
  imports: [NgClass],
})
export class WordleLetterComponent {
  @Input({ required: true }) public letter: Letter;
}