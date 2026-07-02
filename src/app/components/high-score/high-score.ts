import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-high-score',
  standalone: true,
  templateUrl: './high-score.html',
  styleUrl: './high-score.scss'
})
export class HighScore {

  @Input() bestWpm = 0;

  @Input() bestAccuracy = 0;

}