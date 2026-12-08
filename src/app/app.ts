import { DOCUMENT, Component, inject, signal } from '@angular/core';
import { Alert, Avatar, Badge, Button, Card, Skeleton } from '@harvest/ui';

interface Swatch {
  readonly token: string;
  readonly swatchClass: string;
}

@Component({
  imports: [Alert, Avatar, Badge, Button, Card, Skeleton],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly document = inject(DOCUMENT);

  protected readonly swatches: readonly Swatch[] = [
    { token: '--color-primary', swatchClass: 'bg-primary' },
    { token: '--color-accent', swatchClass: 'bg-accent' },
    { token: '--color-muted', swatchClass: 'bg-muted' },
    { token: '--color-border', swatchClass: 'bg-border' },
    { token: '--color-canvas', swatchClass: 'bg-canvas' },
  ];

  protected readonly dark = signal(false);

  protected readonly noticeVisible = signal(false);

  protected toggleTheme(): void {
    const dark = !this.dark();
    this.dark.set(dark);
    this.document.documentElement.classList.toggle('dark', dark);
  }

  protected showNotice(): void {
    this.noticeVisible.set(false);
    queueMicrotask(() => this.noticeVisible.set(true));
  }
}
