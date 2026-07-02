import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StorageService {

  private readonly BEST_WPM = 'bestWpm';
  private readonly BEST_ACCURACY = 'bestAccuracy';

  getBestWpm(): number {

    return Number(
      localStorage.getItem(this.BEST_WPM)
    ) || 0;

  }

  getBestAccuracy(): number {

    return Number(
      localStorage.getItem(this.BEST_ACCURACY)
    ) || 0;

  }

  saveBestWpm(score: number): void {

    localStorage.setItem(
      this.BEST_WPM,
      score.toString()
    );

  }

  saveBestAccuracy(score: number): void {

    localStorage.setItem(
      this.BEST_ACCURACY,
      score.toString()
    );

  }

  clearScores(): void {

    localStorage.removeItem(this.BEST_WPM);

    localStorage.removeItem(this.BEST_ACCURACY);

  }

}