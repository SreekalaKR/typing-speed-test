import { Component, EventEmitter, Input, Output, ElementRef,ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-typing-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './typing-input.html',
  styleUrl: './typing-input.scss'
})
export class TypingInput {

  @Input() typedText = '';

  @Input() gameFinished = false;

  @Output() typedTextChange = new EventEmitter<string>();
  @ViewChild('typingBox')
  typingBox!: ElementRef<HTMLTextAreaElement>;

  focusInput() {

    setTimeout(() => {

      this.typingBox.nativeElement.focus();

    });

  }

  onInput(value: string) {

    this.typedTextChange.emit(value);

  }

}