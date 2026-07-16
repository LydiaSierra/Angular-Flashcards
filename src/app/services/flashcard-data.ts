import { Service } from '@angular/core';

import { Category } from '../models/category';
import { Flashcard } from '../models/flashcard';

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

    private flashcards: Flashcard[] = [
        {
            id: 1,
            categoryId: 1,
            question: 'What is 2 + 2?',
            answer: '4',
            imageUrl: 'https://placehold.co/300'
        }
    ];

    getCategories(): Category[] {
        return this.categories;
    }

    addCategory(name: string): void {

        const newCategory: Category = {
            id: Date.now(),
            name
        };

        this.categories.push(newCategory);

    }

    deleteCategory(id: number): void {

        this.categories =
            this.categories.filter(
                category => category.id !== id
            );

    }

    updateCategory(
        id: number,
        newName: string
    ): void {

        const category =
            this.categories.find(
                category => category.id === id
            );

        if (!category) {
            return;
        }

        category.name = newName;

    }

    getCategoryById(
        id: number
    ): Category | undefined {

        return this.categories.find(
            category => category.id === id
        );

    }

    addFlashcard(
        flashcard: Flashcard
    ): void {

        flashcard.id = Date.now();

        this.flashcards.push(flashcard);

    }

    deleteFlashcard(
        id: number
    ): void {

        this.flashcards =
            this.flashcards.filter(
                flashcard =>
                    flashcard.id !== id
            );

    }


    getFlashcardsByCategory(
        categoryId: number
    ): Flashcard[] {

        return this.flashcards.filter(
            flashcard =>
                flashcard.categoryId === categoryId
        );

    }

}