import { Component, input, output } from '@angular/core';

import { Flashcard }
  from '../../models/flashcard';

@Component({
  selector: 'app-flashcard-card',
  imports: [],
  templateUrl: './flashcard-card.html',
  styleUrl: './flashcard-card.css',
})
export class FlashcardCard {

  flashcard = input.required<Flashcard>();

  editRequested = output<number>();

  deleteRequested = output<number>();

  requestEdit(): void {

    console.log("Card clicked");

    this.editRequested.emit(
      this.flashcard().id
    );

  }

  requestDelete(): void {

    this.deleteRequested.emit(
      this.flashcard().id
    );

  }
}
