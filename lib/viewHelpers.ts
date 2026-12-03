import { STORES } from "./data";
import { storeShort } from "./i18n";
import type { Lang } from "./types";

export { MEAL_EMOJI, MEAL_LABELS, RECIPE_MAP, RECIPE_MAP as RECIPES_BY_ID } from "./data";

export function getStoreNameSafe(id?: string, lang: Lang = "uk"): string {
  return storeShort(STORES.find((s) => s.id === id)?.id ?? STORES[0].id, lang);
}
