import { Service } from '@angular/core';
import { Category } from './models/category';
import { Flashcard } from './models/flashcard';

@Service()
export class FlashcardData {

  private categories: Category[] = [
    {
      id: 1,
      name: 'Mathematics'
    },
    {
      id: 2,
      name: 'Japanese'
    }
  ];

  getCategories(): Category[] {
    return this.categories;
  }

}