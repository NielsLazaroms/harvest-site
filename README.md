# harvest-site

Een demosite die `harvest-ui` gebruikt als elke andere dependency. De inhoud is
een verzonnen groentepakketdienst, Weekkist, met opzet los van wat Harvest zelf
doet: het gaat erom dat een wijziging in de bibliotheek bij een gebruiker
aankomt, en dat die gebruiker niet de eigenaar van de bibliotheek is.

## Hoe de bibliotheek hier komt

```json
"harvest-ui": "file:../harvest-ui/dist/ui"
```

`npm install` knoopt `node_modules/harvest-ui` aan de buildmap van de
bibliotheek, dus een rebuild daar landt hier meteen. Die map staat in
`.gitignore`, dus draai op een verse clone eerst
`cd ../harvest-ui && npm ci && npx ng build ui` voordat je hier installeert.

### Waarom `tailwind-variants` hier ook staat

De bibliotheek stelt haar klassen samen met `tailwind-variants` en zet dat
pakket dus in haar `dependencies`. npm installeert wel de dependencies van een
pakket dat het van een registry haalt, maar **niet** die van een pakket dat met
`file:` is gekoppeld: dan legt het alleen een symlink. Samen met
`preserveSymlinks` begint het zoeken hier en komt het nooit bij
`harvest-ui/node_modules`, waarna de build struikelt over:

```
Could not resolve "tailwind-variants"
  node_modules/harvest-ui/fesm2022/harvest-ui.mjs:3:19
```

Daarom installeert deze repo `tailwind-variants` zelf. Zodra de bibliotheek op
een registry staat mag die regel weg: npm haalt hem dan binnen via `harvest-ui`.
Twee instellingen in `angular.json` maken dit werkend:

- `build.options.preserveSymlinks: true`. Zonder dit zoekt de gekoppelde
  bibliotheek haar eigen Angular op en krijg je `NG0203`-injectiefouten.
- `serve.options.prebundle.exclude: ["harvest-ui"]`. Zonder dit onthoudt
  `ng serve` de bibliotheek en negeert het elke rebuild.

`src/styles.css` importeert de tokens uit de bibliotheek en wijst de scanner van
Tailwind naar het geïnstalleerde pakket:

```css
@import 'tailwindcss';
@import 'harvest-ui/theme.css';
@source "../node_modules/harvest-ui";
```

Die `@source`-regel doet ertoe: de templates van de bibliotheek zitten
gecompileerd in haar bundel, en zonder die regel ziet Tailwind `bg-primary`
nooit en komen de componenten onopgemaakt tevoorschijn.

## De live lus

Twee terminals, **in deze volgorde**:

```bash
# 1. eerst de watch van de bibliotheek; wacht op "Watch mode enabled"
cd ../harvest-ui && npx ng build ui --watch --configuration development

# 2. en pas daarna de site
cd ../harvest-site && npx ng serve
```

Verander `--color-primary` in `harvest-ui/projects/ui/src/theme.css` en zowel
Storybook als deze site kleurt binnen een seconde of twee om.

De volgorde doet ertoe, en dat is getest, geen folklore. Start je de watch van
de bibliotheek terwijl `ng serve` al draait, dan schrijft de site `dist/ui` weg
onder een draaiende compiler, en struikelt de site over:

```
NG1010: 'imports' must be an array of components, directives, pipes, or NgModules.
  Unknown reference.    imports: [Badge, Button, Card, Input],
```

Dat trekt niet vanzelf bij. Sla een willekeurig bestand onder `src/` op om een
rebuild af te dwingen, of herstart `ng serve`. `deleteOutputPath: false` op de
`development`-configuratie van de bibliotheek maakt het raam smaller, maar sluit
het niet. Start de watch eerst en je loopt er niet tegenaan.

## Publiceren

De bibliotheek verschijnt op de publieke npm-registry als `harvest-ui`, met de
hand gereleaset vanuit een workflow in de repo van de bibliotheek. Hier is
daarvoor niets extra's nodig: geen registry-regel, geen `.npmrc`.

Deze site wijst nog naar de buildmap en niet naar een release:

```json
"harvest-ui": "file:../harvest-ui/dist/ui"
```

Zo blijven de twee repo's gelijk oplopen terwijl de bibliotheek verandert. Staat
er eenmaal een versie op npm, vervang het pad dan door `"harvest-ui": "^0.1.0"`
en draai `npm install`. De site hangt dan niet meer aan een checkout ernaast, en
`npm install` werkt op een clone van alleen deze repo.
