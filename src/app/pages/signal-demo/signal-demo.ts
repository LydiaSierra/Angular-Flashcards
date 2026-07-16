import { Component, signal, computed } from '@angular/core';
import { effect } from '@angular/core';

@Component({
  selector: 'app-signal-demo',
  imports: [],
  templateUrl: './signal-demo.html',
  styleUrl: './signal-demo.css',
})
export class SignalDemo {
  constructor() {
  effect(() => {
    console.log('Count changed:', this.count());
  });
}

  count = signal(0);

  increment(): void {

    this.count.update(
      value => value + 1
    );

  }

  decrement(): void {

    this.count.update(
      value => value - 1
    );

  }

  reset(): void {

    this.count.set(0);

  }

  double(): void {

    this.count.update(
      value => value * 2
    );

  }

  isEven = computed(() => this.count() % 2 === 0);

}