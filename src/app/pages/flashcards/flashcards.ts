import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { Flashcard } from '../../models/flashcard';
import { FlashcardForm } from '../../components/flashcard-form/flashcard-form';
import { FlashcardData } from '../../services/flashcard-data';
import { Category } from '../../models/category';
import { FlashcardListItem } from '../../components/flashcard-list-item/flashcard-list-item';

@Component({
  selector: 'app-flashcards',
  imports: [ FlashcardForm, FlashcardListItem],
  templateUrl: './flashcards.html',
  styleUrl: './flashcards.css',
})
export class Flashcards {
  flashcards: Flashcard[] = [];

  categoryId = 0;

  category?: Category;

  editingFlashcard?: Flashcard;

  constructor(
    private route: ActivatedRoute,
    private flashcardData: FlashcardData

  ) {
    this.categoryId =
      Number(
        this.route.snapshot.paramMap.get(
          'categoryId'
        )
      );

    this.category =
      this.flashcardData
        .getCategoryById(
          this.categoryId
        );


    this.flashcards =
      this.flashcardData.getFlashcardsByCategory(
        this.categoryId
      );

  }

  saveFlashcard(
    flashcard: Flashcard
  ): void {

    this.flashcardData.addFlashcard(
      flashcard
    );

    this.flashcards =
      this.flashcardData.getFlashcardsByCategory(
        this.categoryId
      );

  }

  deleteFlashcard(
    id: number
  ): void {

    this.flashcardData.deleteFlashcard(
      id
    );

    this.flashcards =
      this.flashcardData.getFlashcardsByCategory(
        this.categoryId
      );

  }

  editFlashcard(
    id: number
  ): void {

    this.editingFlashcard =
      this.flashcards.find(
        flashcard => flashcard.id === id
      );

  }
}
