# harvest-site

Een demosite die `harvest-ui` gebruikt als elke andere dependency. De inhoud is
een verzonnen groentepakketdienst, Weekkist, met opzet los van wat Harvest zelf
doet: het gaat erom dat een wijziging in de bibliotheek bij een gebruiker
aankomt, en dat die gebruiker niet de eigenaar van de bibliotheek is.

## Hoe de bibliotheek hier komt

```json
"harvest-ui": "^0.1.0"
```

Gewoon van npm, als elke andere dependency. Een clone van alleen deze repo werkt:
`npm install` en klaar, de bibliotheek hoeft er niet naast te staan.

`src/styles.css` importeert de tokens uit de bibliotheek en wijst de scanner van
Tailwind naar het geinstalleerde pakket:

```css
@import 'tailwindcss';
@import 'harvest-ui/theme.css';
@source "../node_modules/harvest-ui";
```

Die `@source`-regel doet ertoe: de templates van de bibliotheek zitten
gecompileerd in haar bundel, en zonder die regel ziet Tailwind `bg-primary`
nooit en komen de componenten onopgemaakt tevoorschijn.

## Werken aan de bibliotheek zelf

Deze site hangt aan een gepubliceerde versie, dus een wijziging in harvest-ui
komt hier pas aan na een release. Dat is met opzet: zo gedraagt deze site zich
als elke andere gebruiker van het pakket.

Wil je tijdelijk wel een live koppeling, zet dan de dependency even terug op het
pad en installeer opnieuw:

```json
"harvest-ui": "file:../harvest-ui/dist/ui"
```

Dan heb je wel de valkuilen terug die daarbij horen: `preserveSymlinks` en
`prebundle.exclude` in `angular.json`, een eigen `tailwind-variants` in de
dependencies, en de volgorde waarin je de watch en `ng serve` start. Zie de
historie van dit bestand als je dat ooit nodig hebt.

## Publiceren

De bibliotheek staat op de publieke npm-registry als `harvest-ui`, gereleaset
vanuit een workflow in de repo van de bibliotheek. Hier is daarvoor niets nodig:
geen registry-regel, geen `.npmrc`.

Een nieuwe versie oppakken is `npm install harvest-ui@latest`.
