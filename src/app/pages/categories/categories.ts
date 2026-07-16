import { Component } from '@angular/core';
import { Router } from '@angular/router';

import { Category } from '../../models/category';
import { FlashcardData } from '../../services/flashcard-data';
import { CategoryCard } from '../../components/category-card/category-card';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-categories',
  imports: [CategoryCard, FormsModule],
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories {

  categories: Category[] = [];
  newCategoryName = '';

  constructor(
    private flashcardData: FlashcardData,
    private router: Router
  ) {
    this.categories =
      this.flashcardData.getCategories();
  }

  addCategory(): void {

    const trimmedName =
      this.newCategoryName.trim();

    if (!trimmedName) {
      return;
    }

    this.flashcardData
      .addCategory(trimmedName);

    this.categories =
      this.flashcardData.getCategories();

    this.newCategoryName = '';

  }

  deleteCategory(categoryId: number): void {
    this.flashcardData
      .deleteCategory(categoryId);

    this.categories =
      this.flashcardData
        .getCategories();
  }
  editCategory(
    categoryId: number
  ): void {

    const currentCategory =
      this.categories.find(
        category =>
          category.id === categoryId
      );

    if (!currentCategory) {
      return;
    }

    const newName =
      prompt(
        'Enter new category name',
        currentCategory.name
      );

    if (
      !newName ||
      !newName.trim()
    ) {
      return;
    }

    this.flashcardData
      .updateCategory(
        categoryId,
        newName.trim()
      );

    this.categories =
      this.flashcardData
        .getCategories();

  }

  openCategory(
    categoryId: number
  ): void {

    this.router.navigate([
      '/flashcards',
      categoryId
    ]);

  }
}