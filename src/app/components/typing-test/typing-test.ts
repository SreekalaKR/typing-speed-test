import { ChangeDetectorRef, Component, NgZone, ViewChild  } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TypingService } from '../../services/typing';
import { StorageService } from '../../services/storage';
import { GameState } from '../../models/game.model';
import { Stats } from '../stats/stats';
import { Controls } from '../controls/controls';
import { Paragraph } from '../paragraph/paragraph';
import { TypingInput } from '../typing-input/typing-input';
import { ProgressBar } from '../progress-bar/progress-bar';
import { HighScore } from '../high-score/high-score';
import { GameOver } from '../game-over/game-over';


@Component({
  selector: 'app-typing-test',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    Stats,
    Controls,
    Paragraph,
    TypingInput,
    ProgressBar,
    HighScore,
    GameOver
  ],
  templateUrl: './typing-test.html',
  styleUrls: ['./typing-test.scss']
})
export class TypingTest {

  game: GameState = {
    difficulty: 'Easy',
    selectedTime: 60,
    timeLeft: 60,
    progress: 0,
    wpm: 0,
    accuracy: 0,
    badge: 'Beginner',
    gameStarted: false,
    gameFinished: false
  };

  typedText = '';
  paragraph = '';
  characters: string[] = [];

  currentIndex = 0;
  correctCharacters = 0;
  incorrectCharacters = 0;
  mistakes = 0;

  bestWpm = 0;
  bestAccuracy = 0;

  timerId: any = null;
  @ViewChild(TypingInput) typingInput!: TypingInput;

  constructor(
    private typingService: TypingService,
    private storageService: StorageService,
    private ngZone: NgZone,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadBestScore();
    this.loadParagraph();
      setTimeout(() => {

       this.typingInput?.focusInput();

      });
  }

  loadParagraph(): void {
    this.paragraph = this.typingService.getRandomParagraph(this.game.difficulty);
    this.characters = this.paragraph.split('');

    this.currentIndex = 0;
    this.correctCharacters = 0;
    this.incorrectCharacters = 0;
  }

  restartGame(): void {

    clearInterval(this.timerId);

    this.typedText = '';

    this.game.timeLeft = this.game.selectedTime;
    this.game.progress = 0;
    this.game.wpm = 0;
    this.game.accuracy = 0;
    this.game.badge = 'Beginner';

    this.game.gameStarted = false;
    this.game.gameFinished = false;

    this.currentIndex = 0;
    this.correctCharacters = 0;
    this.incorrectCharacters = 0;
    this.mistakes = 0;

    this.loadParagraph();

    this.cdr.detectChanges();
    this.typingInput?.focusInput();
  }

  startTimer(): void {

    if (this.timerId) {
      clearInterval(this.timerId);
    }

    this.game.gameStarted = true;

    this.ngZone.runOutsideAngular(() => {

      this.timerId = setInterval(() => {

        this.ngZone.run(() => {

          if (this.game.timeLeft > 0) {

            this.game.timeLeft--;

            this.calculateWPM();

            this.cdr.detectChanges();

          } else {

            this.finishGame();

          }

        });

      }, 1000);

    });

  }

  finishGame(): void {

    if (this.game.gameFinished) {
      return;
    }

    clearInterval(this.timerId);

    this.game.gameFinished = true;

    if (this.game.wpm > this.bestWpm) {
      this.bestWpm = this.game.wpm;
      this.storageService.saveBestWpm(this.bestWpm);
    }

    if (this.game.accuracy > this.bestAccuracy) {
      this.bestAccuracy = this.game.accuracy;
      this.storageService.saveBestAccuracy(this.bestAccuracy);
    }

    this.cdr.detectChanges();
  }

  updateTypedText(value: string): void {
    this.typedText = value;
    this.onTyping();
  }

  onTyping(): void {

    if (!this.game.gameStarted) {
      this.startTimer();
    }

    if (this.typedText.length > this.characters.length) {
      this.typedText = this.typedText.substring(0, this.characters.length);
    }

    this.currentIndex = this.typedText.length;

    this.calculateStats();

    if (this.typedText.length === this.characters.length) {
      this.finishGame();
    }
  }

  calculateStats(): void {

    this.correctCharacters = 0;
    this.incorrectCharacters = 0;

    for (let i = 0; i < this.typedText.length; i++) {

      if (this.typedText[i] === this.characters[i]) {
        this.correctCharacters++;
      } else {
        this.incorrectCharacters++;
      }

    }

    const totalTyped = this.correctCharacters + this.incorrectCharacters;

    this.game.accuracy =
      totalTyped > 0
        ? Math.round((this.correctCharacters / totalTyped) * 100)
        : 0;

    this.game.progress = this.characters.length
      ? Math.round((this.typedText.length / this.characters.length) * 100)
      : 0;

    this.mistakes = this.incorrectCharacters;

    this.calculateWPM();
  }

  calculateWPM(): void {

    const minutesPassed =
      (this.game.selectedTime - this.game.timeLeft) / 60;

    if (minutesPassed <= 0) {
      this.game.wpm = 0;
      this.updateBadge();
      return;
    }

    const wordsTyped = this.correctCharacters / 5;

    this.game.wpm = Math.round(wordsTyped / minutesPassed);

    this.updateBadge();
  }

  updateBadge(): void {

    if (this.game.wpm < 20) {
      this.game.badge = 'Beginner';
    } else if (this.game.wpm < 40) {
      this.game.badge = 'Intermediate';
    } else if (this.game.wpm < 60) {
      this.game.badge = 'Advanced';
    } else {
      this.game.badge = 'Expert';
    }

  }

  loadBestScore(): void {
    this.bestWpm = this.storageService.getBestWpm();
    this.bestAccuracy = this.storageService.getBestAccuracy();
  }

  onDifficultyChange(level: string): void {
    this.game.difficulty = level;
    this.restartGame();
  }

  onTimeChange(time: number): void {
    this.game.selectedTime = time;
    this.restartGame();
  }

}