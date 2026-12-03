# Third-party notices

## Code

The application code is licensed under the MIT License; see [`LICENSE`](LICENSE).

## Recipe dataset

The imported recipe catalog is based on **UniTools World Recipes v2.0.0**:

- Source: <https://github.com/farcrak/unitools-recipes>
- Project: [UniTools — theunitools.com](https://theunitools.com)
- License: **CC BY-SA 4.0** — see [`LICENSE-DATA`](LICENSE-DATA)

Changes made for this app: recipe names, descriptions and ingredient names were translated into Ukrainian; steps were adapted for Ukrainian supermarkets and everyday equipment; prices and nutrition display were recalculated for the app; a recipe catalog and planner were added. The English and Russian recipe texts supplied with the source dataset are redistributed under the same CC BY-SA 4.0 license.

The 35 author recipes in `lib/data.ts` are original additions for this project and are distributed under the same CC BY-SA 4.0 terms as the catalog data.

## Photos

- 406 photos come from the UniTools recipe dataset. Their authors and licenses are stored per recipe (`photoAuthor`, `photoLicense`).
- Additional photos were sourced from Wikipedia / Wikimedia Commons. Their authors, licenses and source pages are recorded in [`scripts/data/photos-extra.json`](scripts/data/photos-extra.json).
- Each recipe screen displays the photo author and license when available.
- Recipes without a suitable freely licensed photo use an illustrated emoji tile instead of an unlicensed image.

## Translations

Translations of imported recipe content are cached in `scripts/data/uk.json` and `scripts/data/uk-en.json` and are distributed under CC BY-SA 4.0 together with the recipe data. The English and Russian interface strings in `lib/i18n.tsx` and the original recipes' translations in `lib/recipe-i18n.ts` are original additions for this project.

## Libraries

The app uses Next.js, React, Tailwind CSS, Lucide, Capacitor and their transitive dependencies. Their licenses are listed in `package-lock.json` and in each package's own license file.
