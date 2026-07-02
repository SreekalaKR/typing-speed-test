import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TypingTest } from "./components/typing-test/typing-test";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TypingTest],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('typing-speed-test');
}
