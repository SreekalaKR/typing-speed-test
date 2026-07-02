import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-game-over',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './game-over.html',
  styleUrl: './game-over.scss'
})
export class GameOver {

  @Input() gameFinished = false;

  @Input() wpm = 0;

  @Input() accuracy = 0;

  @Input() correctCharacters = 0;

  @Input() mistakes = 0;

  @Input() badge = '';

  @Output() playAgain = new EventEmitter<void>();

}