import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FlashcardCard } from './flashcard-card';

describe('FlashcardCard', () => {
  let component: FlashcardCard;
  let fixture: ComponentFixture<FlashcardCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FlashcardCard],
    }).compileComponents();

    fixture = TestBed.createComponent(FlashcardCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
