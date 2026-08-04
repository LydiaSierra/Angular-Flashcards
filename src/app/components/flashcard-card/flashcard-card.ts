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

  flashcard =
    input.required<Flashcard>();

  flipped =
    input(false);

  showActions =
    input(false);

  editRequested =
    output<number>();

  deleteRequested =
    output<number>();

  onEdit(): void {
    this.editRequested.emit(
      this.flashcard().id
    );
  }

  onDelete(): void {
    this.deleteRequested.emit(
      this.flashcard().id
    );
  }

}