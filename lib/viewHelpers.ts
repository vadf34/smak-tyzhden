import { STORES } from "./data";

export { MEAL_EMOJI, MEAL_LABELS, RECIPE_MAP, RECIPE_MAP as RECIPES_BY_ID } from "./data";

export function getStoreNameSafe(id?: string): string {
  return STORES.find((s) => s.id === id)?.short ?? STORES[0].short;
}
