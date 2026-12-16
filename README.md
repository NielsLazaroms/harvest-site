# harvest-site

A demo site that consumes `harvest-ui` like any other dependency. The content is a
fictional veg-box service called Weekkist, deliberately unrelated to Harvest's own
business: the point is that a library change reaches a consumer, and a consumer is
not the library's owner.

## How the library gets here

```json
"harvest-ui": "file:../harvest-ui/dist/ui"
```

`npm install` links `node_modules/harvest-ui` at the library's build output, so
a rebuild there lands here immediately. That output is gitignored, so on a fresh
clone run `cd ../harvest-ui && npm ci && npx ng build ui` before installing here.

### Why `tailwind-variants` is listed here too

The library composes its classes with `tailwind-variants`, so it declares that
package under `dependencies`. npm installs the dependencies of a package it
fetches from a registry, but **not** of one linked with `file:` — it only
symlinks the folder. Combined with `preserveSymlinks`, resolution starts here
and never reaches `harvest-ui/node_modules`, so the build fails with:

```
Could not resolve "tailwind-variants"
  node_modules/harvest-ui/fesm2022/harvest-ui.mjs:3:19
```

So this repo installs `tailwind-variants` itself. Once the library is published
to a registry the entry can go: npm will pull it in through `harvest-ui`. Two settings in `angular.json` make that
work:

- `build.options.preserveSymlinks: true` — without it the linked library
  resolves its own Angular and you get `NG0203` injection errors.
- `serve.options.prebundle.exclude: ["harvest-ui"]` — without it `ng serve`
  caches the library and ignores rebuilds.

`src/styles.css` imports the tokens from the library and points Tailwind's
scanner at the installed package:

```css
@import 'tailwindcss';
@import 'harvest-ui/theme.css';
@source "../node_modules/harvest-ui";
```

The `@source` line matters: the library's templates are compiled into its
bundle, and without it Tailwind never sees `bg-primary` and the components come
out unstyled.

## The live-link loop

Two terminals, **in this order**:

```bash
# 1. library watch first; wait for "Watch mode enabled"
cd ../harvest-ui && npx ng build ui --watch --configuration development

# 2. only then the site
cd ../harvest-site && npx ng serve
```

Change `--color-primary` in `harvest-ui/projects/ui/src/theme.css` and both
Storybook and this site restyle within a second or two.

The order matters, and this is tested, not folklore. Starting the library watch
while `ng serve` is already up makes the site rewrite `dist/ui` underneath a
running compiler, and the site then fails with:

```
NG1010: 'imports' must be an array of components, directives, pipes, or NgModules.
  Unknown reference.    imports: [Badge, Button, Card, Input],
```

It does not clear by itself. Save any file under `src/` to force a rebuild, or
restart `ng serve`. `deleteOutputPath: false` on the library's `development`
configuration narrows the window but does not close it. Start the watch first
and the problem does not arise.

## Publishing

The library publishes to the public npm registry as `harvest-ui`, released by
hand from a workflow in the library repo. Nothing extra is needed here: no
registry entry, no `.npmrc`.

This site still points at the build output rather than a release:

```json
"harvest-ui": "file:../harvest-ui/dist/ui"
```

That keeps the two repos in step while the library changes. Once a version is
on npm, swap the path for `"harvest-ui": "^0.1.0"` and run `npm install`. The
site then stops depending on a sibling checkout, and `npm install` works on a
clone of this repo alone.
