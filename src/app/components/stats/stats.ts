import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stats',
  standalone: true,
  templateUrl: './stats.html',
  styleUrl: './stats.scss'
})
export class Stats {

  @Input() timeLeft = 60;
  @Input() wpm = 0;
  @Input() accuracy = 100;

}