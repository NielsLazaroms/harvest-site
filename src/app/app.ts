import { DOCUMENT, Component, inject, signal } from '@angular/core';
import { Alert, Avatar, Badge, Button, Card, Skeleton, buttonVariants } from '@harvest/ui';

interface Box {
  readonly name: string;
  readonly size: string;
  readonly price: string;
  readonly body: string;
}

interface Step {
  readonly when: string;
  readonly title: string;
  readonly body: string;
}

interface Grower {
  readonly name: string;
  readonly farm: string;
  readonly quote: string;
}

interface Item {
  readonly produce: string;
  readonly grower: string;
  readonly amount: string;
}

@Component({
  imports: [Alert, Avatar, Badge, Button, Card, Skeleton],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly document = inject(DOCUMENT);

  protected readonly navLink = buttonVariants({ size: 'sm' });
  protected readonly heroLink = buttonVariants({ size: 'lg' });
  protected readonly heroLinkSecondary = buttonVariants({ size: 'lg', variant: 'secondary' });
  protected readonly cardLink = buttonVariants({ size: 'sm', variant: 'ghost' });

  protected readonly dark = signal(false);

  protected readonly boxes: readonly Box[] = [
    {
      name: 'De kleine kist',
      size: 'Twee personen',
      price: '€ 16,50 per week',
      body: 'Zes tot acht soorten, genoeg voor drie of vier maaltijden. Je kunt een week overslaan wanneer je wilt.',
    },
    {
      name: 'De gezinskist',
      size: 'Vier personen',
      price: '€ 27,00 per week',
      body: 'Tien tot twaalf soorten, met wat meer aardappelen en uien dan de kleine. De populairste keuze.',
    },
    {
      name: 'Alleen fruit',
      size: 'Los te bestellen',
      price: '€ 11,00 per week',
      body: 'Wat er dat moment rijp is, en in de winter appels en peren uit de koeling van de Hoeve.',
    },
  ];

  protected readonly steps: readonly Step[] = [
    {
      when: 'Zondag',
      title: 'Je kiest je kist',
      body: 'Aanpassen of overslaan kan tot zondagavond. Daarna geven we de aantallen door aan de telers.',
    },
    {
      when: 'Woensdag',
      title: 'Er wordt geoogst',
      body: 'Wat je donderdag krijgt, stond woensdag nog op het land. Daarom weten we vooraf niet precies wat erin zit.',
    },
    {
      when: 'Donderdag',
      title: 'De kist staat voor de deur',
      body: 'Tussen zeven en twaalf uur. De lege kist van vorige week nemen we dan weer mee.',
    },
  ];

  protected readonly growers: readonly Grower[] = [
    {
      name: 'Rineke Veenstra',
      farm: 'De Lage Hoeve',
      quote:
        'Wij telen vijftig soorten op zes hectare. Dat is onhandig voor een supermarkt en precies goed voor een kist.',
    },
    {
      name: 'Joost Brinkman',
      farm: 'Kwekerij Brinkman',
      quote:
        'In februari is het schorseneren en boerenkool. Mensen schrikken daarvan en koken het dan toch.',
    },
    {
      name: 'Samira Haddad',
      farm: 'Tuinderij Oostzijde',
      quote: 'De kistenklanten betalen in maart al voor augustus. Daar plant ik mijn hele jaar op.',
    },
  ];

  protected readonly items = signal<readonly Item[] | null>(null);

  protected readonly noticeVisible = signal(true);

  constructor() {
    setTimeout(
      () =>
        this.items.set([
          { produce: 'Pastinaak', grower: 'De Lage Hoeve', amount: '600 g' },
          { produce: 'Rode bieten', grower: 'Kwekerij Brinkman', amount: '1 kg' },
          { produce: 'Veldsla', grower: 'Tuinderij Oostzijde', amount: '150 g' },
          { produce: 'Winterpeen', grower: 'De Lage Hoeve', amount: '1,5 kg' },
          { produce: 'Knolselderij', grower: 'Kwekerij Brinkman', amount: '1 stuk' },
        ]),
      900,
    );
  }

  protected toggleTheme(): void {
    const dark = !this.dark();
    this.dark.set(dark);
    this.document.documentElement.classList.toggle('dark', dark);
  }
}
