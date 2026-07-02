import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-paragraph',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './paragraph.html',
  styleUrl: './paragraph.scss'
})
export class Paragraph {

  @Input() characters: string[] = [];

  @Input() typedText = '';

}