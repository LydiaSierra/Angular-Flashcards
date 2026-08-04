import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlashcardListItem } from './flashcard-list-item';

describe('FlashcardListItem', () => {
  let component: FlashcardListItem;
  let fixture: ComponentFixture<FlashcardListItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlashcardListItem],
    }).compileComponents();

    fixture = TestBed.createComponent(FlashcardListItem);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
