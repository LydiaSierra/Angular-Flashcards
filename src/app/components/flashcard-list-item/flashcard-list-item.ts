import {
  Component,
  input,
  output
} from '@angular/core';

import { Flashcard }
  from '../../models/flashcard';

@Component({
  selector: 'app-flashcard-list-item',
  imports: [],
  templateUrl: './flashcard-list-item.html',
  styleUrl: './flashcard-list-item.css',
})
export class FlashcardListItem {

  flashcard =
    input.required<Flashcard>();

  editRequested =
    output<number>();

  deleteRequested =
    output<number>();

  edit(): void {

    this.editRequested.emit(
      this.flashcard().id
    );

  }

  delete(): void {

    this.deleteRequested.emit(
      this.flashcard().id
    );

  }

}