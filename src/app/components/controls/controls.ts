import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-controls',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './controls.html',
  styleUrl: './controls.scss'
})
export class Controls {

  @Input() difficulty = 'Easy';
  @Input() selectedTime = 60;
  @Input() gameStarted = false;

  @Output() difficultyChange = new EventEmitter<string>();
  @Output() selectedTimeChange = new EventEmitter<number>();

}