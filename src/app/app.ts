import { Component, signal } from '@angular/core';
import { Badge, Button, Card, Input } from '@harvest/ui';

interface Crop {
  readonly name: string;
  readonly season: string;
  readonly note: string;
}

@Component({
  imports: [Badge, Button, Card, Input],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly email = signal('');

  protected readonly crops: readonly Crop[] = [
    {
      name: 'Autumn squash',
      season: 'October',
      note: 'Dense, sweet and keeps all winter. Harvested from the south field.',
    },
    {
      name: 'Cavolo nero',
      season: 'November',
      note: 'Sweeter after the first frost. Cut the outer leaves and it keeps going.',
    },
    {
      name: 'Borlotti beans',
      season: 'September',
      note: 'Dried on the vine, then shelled by hand. Two weeks of patience.',
    },
  ];
}
