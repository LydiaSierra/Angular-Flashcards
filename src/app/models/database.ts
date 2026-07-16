import { Category } from './category';
import { Flashcard } from './flashcard';

export interface Database {

  categories: Category[];

  flashcards: Flashcard[];

}