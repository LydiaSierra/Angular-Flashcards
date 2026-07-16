import { Routes } from '@angular/router';

import { Categories } from './pages/categories/categories';
import { Flashcards } from './pages/flashcards/flashcards';
import { Play } from './pages/play/play';
import { SignalDemo } from './pages/signal-demo/signal-demo';

export const routes: Routes = [
  {
    path: '',
    component: Categories
  },
  {
    path: 'flashcards/:categoryId',
    component: Flashcards
  },
  {
    path: 'play/:categoryId',
    component: Play
  },
  {
    path: 'signal-demo',
    component: SignalDemo
  }
];