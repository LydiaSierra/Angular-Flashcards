import { Service, inject } from '@angular/core';

import { Database } from '../models/database';
import { Category } from '../models/category';
import { Flashcard } from '../models/flashcard';

import { Storage } from './database-storage';

@Service()
export class FlashcardData {

    private storage = inject(Storage);

    private readonly defaultDatabase: Database = {

        categories: [
            {
                id: 1,
                name: 'Mathematics'
            },
            {
                id: 2,
                name: 'Japanese'
            }
        ],

        flashcards: [
            {
                id: 1,
                categoryId: 1,
                question: 'What is 2 + 2?',
                answer: '4',
                imageUrl: 'https://placehold.co/300'
            }
        ]

    };

    private database: Database =
        this.storage.load()
        ?? structuredClone(this.defaultDatabase);

    private saveDatabase(): void {

        this.storage.save(
            this.database
        );

    }

    getCategories(): Category[] {

        return this.database.categories;

    }

    addCategory(
        name: string
    ): void {

        this.database.categories.push({

            id: Date.now(),
            name

        });

        this.saveDatabase();

    }

    deleteCategory(
        id: number
    ): void {

        this.database.categories =
            this.database.categories.filter(

                category =>
                    category.id !== id

            );

        this.saveDatabase();

    }

    updateCategory(
        id: number,
        newName: string
    ): void {

        const category =
            this.database.categories.find(

                category =>
                    category.id === id

            );

        if (!category) {
            return;
        }

        category.name = newName;

        this.saveDatabase();

    }

    getCategoryById(
        id: number
    ): Category | undefined {

        return this.database.categories.find(

            category =>
                category.id === id

        );

    }

    addFlashcard(
        flashcard: Flashcard
    ): void {

        flashcard.id = Date.now();

        this.database.flashcards.push(
            flashcard
        );

        this.saveDatabase();

    }

    deleteFlashcard(
        id: number
    ): void {

        this.database.flashcards =
            this.database.flashcards.filter(

                flashcard =>
                    flashcard.id !== id

            );

        this.saveDatabase();

    }

    getFlashcardsByCategory(
        categoryId: number
    ): Flashcard[] {

        return this.database.flashcards.filter(

            flashcard =>
                flashcard.categoryId === categoryId

        );

    }

}