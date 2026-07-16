import { Component, output, input, inject, effect } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Flashcard } from '../../models/flashcard';


@Component({
  selector: 'app-flashcard-form',
  imports: [ReactiveFormsModule],
  templateUrl: './flashcard-form.html',
  styleUrl: './flashcard-form.css',
})
export class FlashcardForm {

  private formBuilder = inject(FormBuilder);

  form = this.formBuilder.group({

    question: [
      '',
      Validators.required
    ],

    answer: [
      '',
      Validators.required
    ],

    imageUrl: ['']

  });

  private syncForm = effect(() => {

    const flashcard = this.flashcard();

    if (!flashcard) {

      this.form.reset();

      return;

    }

    this.form.patchValue({

      question: flashcard.question,

      answer: flashcard.answer,

      imageUrl: flashcard.imageUrl

    });

  });

  categoryId = input.required<number>();

  saved = output<Flashcard>()

  flashcard = input<Flashcard | undefined>(undefined);

  onSave(): void {

    const flashcard: Flashcard = {

      id: 0,

      categoryId: this.categoryId(),

      question:
        this.form.value.question ?? '',

      answer:
        this.form.value.answer ?? '',

      imageUrl:
        this.form.value.imageUrl ?? ''

    };

    this.saved.emit(
      flashcard
    );

    this.form.reset();

  }
}