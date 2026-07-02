import { Injectable } from '@angular/core';

import {
  EASY_PARAGRAPHS,
  MEDIUM_PARAGRAPHS,
  HARD_PARAGRAPHS
} from '../../assets/paragraphs';

@Injectable({
  providedIn: 'root'
})
export class TypingService {

  getRandomParagraph(level: string): string {

    let paragraphs: string[] = [];

    switch (level) {

      case 'Easy':
        paragraphs = EASY_PARAGRAPHS;
        break;

      case 'Medium':
        paragraphs = MEDIUM_PARAGRAPHS;
        break;

      case 'Hard':
        paragraphs = HARD_PARAGRAPHS;
        break;

      default:
        paragraphs = EASY_PARAGRAPHS;

    }

    const randomIndex = Math.floor(Math.random() * paragraphs.length);

    return paragraphs[randomIndex];

  }

}