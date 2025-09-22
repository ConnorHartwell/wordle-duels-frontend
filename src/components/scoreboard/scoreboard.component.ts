import { Component, Input } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { PlayerScore } from '../../services/websocket.service';
import { Observable, of } from 'rxjs';

@Component({
  selector: 'scoreboard',
  standalone: true,
  imports: [AsyncPipe],
  templateUrl: './scoreboard.component.html',
  styleUrl: './scoreboard.component.scss'
})
export class ScoreboardComponent {
  @Input() scores$: Observable<PlayerScore[]> = of([]);
}
