import { Component, input } from '@angular/core';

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
    input.required<boolean>();

}