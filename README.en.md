# Smak Tyzhden (Taste of the Week)

[Українська](README.md) · [English](README.en.md) · [Русский](README.ru.md)

## Download the APK

Ready-to-install release APK for Android 6.0+: [GitHub Releases](https://github.com/vadf34/smak-tyzhden/releases/latest).
Current release: [v1.2.0](https://github.com/vadf34/smak-tyzhden/releases/tag/v1.2.0).

A smart weekly meal planner on a budget, with prices from Ukrainian supermarkets.
The interface is available in **Ukrainian, English and Russian** (switch it in onboarding or settings); prices are always in Ukrainian hryvnia (₴).
It is a mobile-first PWA built with Next.js, Tailwind CSS and Lucide; the Capacitor APK runs as a regular Android app.
The plan and the selected language are saved in `localStorage`, so nothing is lost after a restart.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. For a production build:

```bash
npm run build
```

The static export is in `out/`. The PWA manifest and service worker live in `public/`; once deployed over HTTPS, the app can be installed from "Add to home screen".

## Features

- **Three interface languages**: Ukrainian, English, Russian. Recipe names and descriptions, cooking steps, products, countries, allergens, categories and hints are translated; catalog search works in the selected language. The language is saved with the plan.
- 7-step onboarding with a progress bar: stores, household size with children's ages, meals, budget, allergies, unwanted products and kitchen equipment.
- A generation screen with an animated checklist.
- A 7-day plan: calories, basket cost, price per portion, and day/recipe details.
- Replace a dish with a similar alternative (soup → soup, salad → salad) respecting budget, macros, allergies and exclusions; ingredients and steps change with the name.
- Full catalog of 536 recipes (501 imported + 35 original) from 127 countries: search by dish, country or ingredient, filters by meal and category, photos, steps, macros and price per portion. 391 recipes are plannable; the rest (desserts, sauces, drinks) are catalog-only.
- A shopping list grouped by store category, with check-off of items you already have and live total recalculation.
- Every shopping row shows a friendly amount (g/ml/pcs), unit price, selected store and a hint where it is cheaper.
- Switching the store inside the shopping list immediately recalculates prices and the whole menu.
- Settings for language, budget, household and main store recalculate the entire plan instantly.
- "Restart all steps" returns to onboarding and clears the plan while keeping the chosen language.
- Android system insets are respected (status bar, navigation, cutout): insets are applied both natively and via CSS safe-area, without double offset; all buttons and chips have a 44 px touch target.

## Data and algorithm

- `lib/data.ts` — 8 store chains (ATB Market, Silpo, Novus, Varus, Auchan, Fora, Eko Market, METRO), base prices in hryvnia and 35 original recipes.
- `lib/catalog.ts` — generated catalog: 501 recipes (356 plannable) and 539 products; together with the 35 original recipes — 536 recipes (391 plannable) and 609 products. Generator: `scripts/build-catalog.mjs`.
- `lib/i18n.tsx` — interface dictionaries and localized entity names; `lib/recipe-i18n.ts` — translations of the original recipes. Imported recipes carry `i18n.en/ru` in the catalog; Ukrainian is the source language, and translated products have `nameI18n`.
- Recipe source: [UniTools World Recipes v2.0.0](https://github.com/farcrak/unitools-recipes) (CC BY-SA 4.0, "UniTools — theunitools.com"), 127 countries. Names, descriptions and ingredients were translated into Ukrainian, and the steps adapted to products sold in Ukrainian stores; English and Russian texts come from the same source.
- Photos: 487 of 536 recipes have photos compressed to 600×400 WebP in `public/recipes` (406 from UniTools, the rest from free Wikipedia/Wikimedia Commons images). The 35 original recipes and 14 rare dishes use a gradient emoji tile. Each photo's author and license are stored with the recipe and shown on its detail screen (`photoAuthor`, `photoLicense`); sources are in `scripts/data/photos-extra.json`.
- Prices for other chains are calculated as coefficients of the base ATB prices: approximate averages, not an official price list. There is no live supermarket API in the app.
- Shopping quantities are kept in grams/millilitres and pieces: 300 g of salmon never becomes 300 kg. Salt and water are pantry items and are omitted from the shopping list.
- `lib/planner.ts` — portion calculation by age, filtering by allergies/exclusions/equipment, budget-aware dish selection, ingredient aggregation and total cost.

## Regenerating the catalog

```bash
node scripts/build-catalog.mjs   # lib/catalog.ts from scripts/data/*.json
node scripts/fetch-photos.mjs    # download and compress photos (network required)
node scripts/fetch-missing-photos-batch.mjs   # look up Wikipedia photos for recipes without one
node scripts/fetch-missing-photos-search.mjs  # Wikipedia search for the remainder
node scripts/fetch-missing-photos.mjs         # Wikimedia Commons fallback
```

Translations are cached in `scripts/data/uk.json` (from Russian) and `scripts/data/uk-en.json` (from English), so regeneration does not need network access.

> Note: this is a Next.js PWA because the original requirements explicitly named Tailwind CSS, Lucide and `localStorage`; the APK wraps the same export in a Capacitor WebView.

## Building the APK

The release APK is built from the static export with Capacitor:

```bash
npm run build
npx cap sync android
JAVA_HOME=/usr/lib/jvm/java-21-openjdk ANDROID_HOME=/opt/android-sdk \
  ./gradlew -p android assembleRelease
```

`scripts/build-apk.sh` packages and signs the release APK with the same upload key as previous releases — required for upgrades over an installed app.

Requirements:
- JDK 21 at `/usr/lib/jvm/java-21-openjdk` (or `JAVA_HOME`);
- Android SDK at `/opt/android-sdk` (`platforms;android-35`, `build-tools;35.0.0`, `platform-tools`);
- on ARM systems, qemu wrappers for native SDK tools in `/opt/android-tools` (aapt2, aapt, aidl, zipalign), configured in `android/gradle.properties`;
- a local Maven cache `/opt/local-maven` for Android Gradle Plugin dependencies (wired in `android/build.gradle`) to avoid network timeouts.

## Changelog

- **1.2** — Ukrainian, English and Russian interface and content; language switch in onboarding and settings; localized product, country and allergen names and search; translations for all 536 recipes and 609 products; service worker `v4`.
- **1.1** — status bar fix, 44 px touch targets, real dish replacement, catalog with 536 recipes and 487 photos, service worker `v3`.

## Licenses

- App code: [MIT](LICENSE).
- Recipe catalog, Ukrainian translations and adaptations: [CC BY-SA 4.0](LICENSE-DATA), based on [UniTools World Recipes](https://github.com/farcrak/unitools-recipes) (UniTools — theunitools.com).
- Photos are under their respective licenses; authors, licenses and sources are listed in the recipes and in [`scripts/data/photos-extra.json`](scripts/data/photos-extra.json).
- Full attribution: [NOTICE.md](NOTICE.md).
- Privacy policy: [PRIVACY.md](PRIVACY.md).
