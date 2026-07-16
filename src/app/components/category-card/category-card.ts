import { Component, input, output } from '@angular/core';

import { Category } from '../../models/category';

@Component({
  selector: 'app-category-card',
  imports: [],
  templateUrl: './category-card.html',
  styleUrl: './category-card.css',
})
export class CategoryCard {

  category = input.required<Category>();

  editRequested = output<number>();

  openRequested = output<number>();

  deleteRequested = output<number>();

  onDelete(): void {
    this.deleteRequested.emit(
      this.category().id
    );
  }

  onEdit(): void {
    this.editRequested.emit(
      this.category().id
    );
  }

  onOpen(): void {
  this.openRequested.emit(
    this.category().id
  );
}
}