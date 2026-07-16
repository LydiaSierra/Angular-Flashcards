import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { FlashcardData } from '../../services/flashcard-data';
import { Flashcard } from '../../models/flashcard';
import { FlashcardCard }
  from '../../components/flashcard-card/flashcard-card';


@Component({
  selector: 'app-play',
  imports: [FlashcardCard],
  templateUrl: './play.html',
  styleUrl: './play.css',
})
export class Play {

  flashcards: Flashcard[] = [];

  currentIndex = 0;

  categoryiD = 0;

  isFlipped = false;

  constructor(
    private route: ActivatedRoute,
    private flashcardData: FlashcardData
  ) {

    const categoryId = Number(
      this.route.snapshot.paramMap.get(
        'categoryId'
      )
    );

    this.flashcards =
      this.flashcardData.getFlashcardsByCategory(
        categoryId
      );

  }

  get currentFlashcard():
    Flashcard | undefined {

    return this.flashcards[
      this.currentIndex
    ];

  }

  next(): void {

    if (
      this.currentIndex <
      this.flashcards.length - 1
    ) {

      this.currentIndex++;

      this.isFlipped = false;

    }

  }

  previous(): void {

    if (this.currentIndex > 0) {

      this.currentIndex--;
      this.isFlipped = false;

    }

  }

  toggleCard(): void {

    this.isFlipped = !this.isFlipped;

  }

}