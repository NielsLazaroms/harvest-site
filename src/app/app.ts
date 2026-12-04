import { Component, signal } from '@angular/core';
import { Badge, Button, Card, Input } from '@harvest/ui';

interface Swatch {
  readonly token: string;
  readonly swatchClass: string;
}

@Component({
  imports: [Badge, Button, Card, Input],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly email = signal('');

  protected readonly swatches: readonly Swatch[] = [
    { token: '--color-primary', swatchClass: 'bg-primary' },
    { token: '--color-accent', swatchClass: 'bg-accent' },
    { token: '--color-muted', swatchClass: 'bg-muted' },
    { token: '--color-border', swatchClass: 'bg-border' },
    { token: '--color-canvas', swatchClass: 'bg-canvas' },
  ];
}
