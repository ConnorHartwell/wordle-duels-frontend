import { Component, Input, effect } from '@angular/core';
import { NgClass } from '@angular/common';
import { PlayerScore } from '../../services/websocket.service';

@Component({
  selector: 'scoreboard',
  standalone: true,
  imports: [NgClass],
  templateUrl: './scoreboard.component.html',
  styleUrl: './scoreboard.component.scss'
})
export class ScoreboardComponent {
  @Input() scores: PlayerScore[] = [];

  public animatingScores: Set<string> = new Set();
  private previousScores: Map<string, number> = new Map();

  constructor() {
    effect(() => {
      const scores = this.scores;
      scores.forEach((player) => {
        const previousScore = this.previousScores.get(player.username);

        // If score has changed and increased, trigger animation
        if (previousScore !== undefined && player.score > previousScore) {
          this.animatingScores.add(player.username);
          setTimeout(() => {
            this.animatingScores.delete(player.username);
          }, 300);
        }

        // Update previous score
        this.previousScores.set(player.username, player.score);
      });
    });
  }

  public isAnimating(username: string): boolean {
    return this.animatingScores.has(username);
  }
}
