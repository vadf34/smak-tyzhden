import {
  PLANNER_RECIPES,
  PRODUCT_MAP,
  RECIPE_MAP,
  STORES,
} from "./data";
import { dayLabels, dayShort, formatMoney, formatNumber, mealLabels, tr } from "./i18n";
import type {
  Lang,
  MealType,
  Plan,
  Unit,
  PlanDay,
  PlannedMeal,
  Product,
  Profile,
  Recipe,
  ShoppingItem,
} from "./types";

export const MEAL_TYPES: MealType[] = ["breakfast", "lunch", "dinner"];

export function getStore(id: string) {
  return STORES.find((s) => s.id === id) ?? STORES[0];
}

export function productPrice(product: Product, storeId: string): number {
  return product.price * getStore(storeId).factor;
}

export function money(value: number, lang: Lang = "uk"): string {
  return formatMoney(value, lang);
}

function formatNumberLocale(value: number, lang: Lang, fractionDigits = 0): string {
  return formatNumber(value, lang, fractionDigits);
}

export function priceLabel(value: number, lang: Lang = "uk"): string {
  const rounded = Math.round(value * 100) / 100;
  const oneDecimal = Math.round(rounded * 10) / 10;
  const digits =
    value < 10
      ? Math.abs(rounded - Math.round(rounded)) > 0.001 ? 2 : 0
      : Math.abs(oneDecimal - Math.round(oneDecimal)) > 0.001 ? 1 : 0;
  return `${formatNumberLocale(digits === 1 ? oneDecimal : rounded, lang, digits)} ₴`;
}

export function unitLabel(unit: Unit, lang: Lang = "uk"): string {
  if (unit === "pcs") return tr(lang, "шт.");
  return unit === "kg" ? tr(lang, "кг") : tr(lang, "л");
}

export function unitPriceLabel(product: Product, storeId: string, lang: Lang = "uk"): string {
  return `${priceLabel(productPrice(product, storeId), lang)}/${unitLabel(product.unit, lang)}`;
}

export function bestPrice(product: Product): { store: (typeof STORES)[number]; price: number } {
  return STORES.map((store) => ({ store, price: productPrice(product, store.id) })).sort(
    (a, b) => a.price - b.price,
  )[0];
}

/** Кількість, яку справді кладуть у кошик: г/мл для kg/l, цілі штуки для pcs. */
export function amountLabel(amount: number, unit: Unit, lang: Lang = "uk"): string {
  const safe = Math.max(0, amount);
  if (unit === "pcs") {
    return `${formatNumberLocale(Math.ceil(safe), lang)} ${tr(lang, "шт.")}`;
  }
  if (safe < 1000) {
    const value = Math.max(1, Math.round(safe));
    return `${formatNumberLocale(value, lang)} ${unit === "l" ? tr(lang, "мл") : tr(lang, "г")}`;
  }
  const whole = safe / 1000;
  const digits = Math.abs(whole % 1) < 0.001 ? 0 : 1;
  return `${formatNumberLocale(whole, lang, digits)} ${unitLabel(unit, lang)}`;
}

/** Округлення для покупки: штуки вгору, вага/об’єм — до 10 г/мл. */
export function purchaseAmount(productId: string, exactAmount: number): number {
  const unit = PRODUCT_MAP[productId]?.unit ?? "kg";
  if (unit === "pcs") return Math.ceil(exactAmount);
  return Math.ceil(exactAmount / 10) * 10;
}

export function ingredientCost(productId: string, amount: number, storeId: string): number {
  const product = PRODUCT_MAP[productId];
  if (!product) return 0;
  const base = productPrice(product, storeId);
  return product.unit === "pcs" ? Math.ceil(amount) * base : (amount / 1000) * base;
}

export function recipeCost(recipe: Recipe, storeId: string, portions = 1): number {
  return recipe.ingredients.reduce(
    (sum, ing) => sum + ingredientCost(ing.productId, ing.grams * portions, storeId),
    0,
  );
}

export function childFactor(age: number): number {
  if (age < 3) return 0.3;
  if (age < 7) return 0.5;
  if (age < 11) return 0.65;
  if (age < 15) return 0.8;
  return 1;
}

export function childCalories(age: number): number {
  if (age < 3) return 1000;
  if (age < 7) return 1400;
  if (age < 11) return 1800;
  if (age < 15) return 2200;
  return 2400;
}

export function peopleFactor(profile: Profile): number {
  return profile.adults + profile.children.reduce((sum, child) => sum + childFactor(child.age), 0);
}

export function calorieTarget(profile: Profile): number {
  return profile.adults * 2000 + profile.children.reduce((sum, child) => sum + childCalories(child.age), 0);
}

export function budgetInfo(profile: Profile, lang: Lang = "uk"): { id: "base" | "optimal" | "reserve"; label: string; hint: string } {
  const perPerson = profile.budget / Math.max(peopleFactor(profile), 0.5);
  if (perPerson < 900) {
    return { id: "base", label: tr(lang, "Базовий"), hint: tr(lang, "Прості ситні страви: крупи, овочі, курка, яйця") };
  }
  if (perPerson < 1400) {
    return { id: "optimal", label: tr(lang, "Оптимальний"), hint: tr(lang, "Різноманітне меню з рибою, сиром і свіжими овочами") };
  }
  return { id: "reserve", label: tr(lang, "Із запасом"), hint: tr(lang, "Червона риба, свіжа зелень, будь-які овочі") };
}

export function recipeContains(recipe: Recipe): string[] {
  return recipe.ingredients.map((i) => i.productId);
}

function textMatchesStop(recipe: Recipe, stops: string[]): boolean {
  const names = recipe.ingredients
    .map((i) => PRODUCT_MAP[i.productId]?.name.toLowerCase() ?? "")
    .join(" ");
  return stops.some((stop) => {
    const value = stop.trim().toLowerCase();
    if (!value) return false;
    return (
      recipeContains(recipe).includes(stop) ||
      names.includes(value) ||
      recipe.name.toLowerCase().includes(value)
    );
  });
}

export function isRecipeAllowed(recipe: Recipe, profile: Profile): boolean {
  const ingredientAllergens = recipe.ingredients.flatMap(
    (ing) => PRODUCT_MAP[ing.productId]?.allergens ?? [],
  );
  if ([...recipe.allergens, ...ingredientAllergens].some((a) => profile.allergies.includes(a))) {
    return false;
  }
  if (textMatchesStop(recipe, profile.stopProducts)) return false;
  if (recipe.equipment.length > 0 && !recipe.equipment.every((e) => profile.equipment.includes(e))) {
    return false;
  }
  return true;
}

type SelectedMeal = {
  key: string;
  dayIndex: number;
  meal: MealType;
  scope: "personal" | "family";
  recipeId: string;
  portions: number;
};

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function allowedFor(meal: MealType, profile: Profile): Recipe[] {
  return PLANNER_RECIPES.filter((r) => r.meal === meal && isRecipeAllowed(r, profile));
}

function scoreRecipe(recipe: Recipe, storeId: string, portions: number, mode: string): number {
  const cost = recipeCost(recipe, storeId, portions);
  let score = 100 - cost / Math.max(portions, 1) / 12 + recipe.nutrition.protein / 6;
  if (mode === "base" && recipe.cheap) score += 22;
  if (mode === "reserve" && recipe.premium) score += 26;
  if (mode === "optimal" && recipe.premium) score -= 8;
  return score;
}

function pickRecipe(
  meal: MealType,
  profile: Profile,
  portions: number,
  offset: number,
  mode: string,
  used: string[],
): Recipe | undefined {
  const allowed = allowedFor(meal, profile);
  if (allowed.length === 0) return undefined;
  const ranked = [...allowed].sort(
    (a, b) => scoreRecipe(b, profile.stores[0], portions, mode) - scoreRecipe(a, profile.stores[0], portions, mode),
  );
  const preferred = ranked.filter((r) => !used.includes(r.id));
  const pool = preferred.length > 0 ? preferred : ranked;
  return pool[(offset + hashString(meal)) % pool.length];
}

export function buildPlan(profile: Profile, overrides: Record<string, string> = {}, lang: Lang = "uk"): Plan {
  const factor = Math.max(peopleFactor(profile), 0.1);
  const storeId = profile.stores[0] ?? "atb";
  const mode = budgetInfo(profile).id;
  const selected: SelectedMeal[] = [];

  MEAL_TYPES.forEach((meal) => {
    for (let day = 0; day < 7; day += 1) {
      const personal = profile.meals.personal[meal];
      const family = profile.meals.family[meal];
      if (personal) {
        const key = `${day}-${meal}-personal`;
        const forced = overrides[key] ? RECIPE_MAP[overrides[key]] : undefined;
        const recipe =
          forced && isRecipeAllowed(forced, profile)
            ? forced
            : pickRecipe(meal, profile, 1, day + 1, mode, selected.map((s) => s.recipeId));
        if (recipe) selected.push({ key, dayIndex: day, meal, scope: "personal", recipeId: recipe.id, portions: 1 });
      }
      if (family) {
        const key = `${day}-${meal}-family`;
        const forced = overrides[key] ? RECIPE_MAP[overrides[key]] : undefined;
        const recipe =
          forced && isRecipeAllowed(forced, profile)
            ? forced
            : pickRecipe(meal, profile, factor, day + 3, mode, selected.map((s) => s.recipeId));
        if (recipe) selected.push({ key, dayIndex: day, meal, scope: "family", recipeId: recipe.id, portions: factor });
      }
    }
  });

  const mealCost = (meal: SelectedMeal) =>
    recipeCost(RECIPE_MAP[meal.recipeId], storeId, meal.portions);
  const total = () => selected.reduce((sum, meal) => sum + mealCost(meal), 0);

  // Якщо бюджет тісний — послідовно замінюємо найдорожчу страву на дешевшу,
  // але не чіпаємо страви, які користувач обрав вручну.
  for (let i = 0; i < 160 && total() > profile.budget; i += 1) {
    const ranked = [...selected].sort((a, b) => mealCost(b) - mealCost(a));
    let changed = false;
    for (const meal of ranked) {
      if (overrides[meal.key]) continue;
      const current = RECIPE_MAP[meal.recipeId];
      const usedElsewhere = new Set(
        selected.filter((other) => other !== meal).map((other) => other.recipeId),
      );
      const cheaper = allowedFor(meal.meal, profile)
        .filter((r) => r.id !== current.id && !usedElsewhere.has(r.id))
        .sort((a, b) => recipeCost(a, storeId, meal.portions) - recipeCost(b, storeId, meal.portions))[0];
      if (cheaper && recipeCost(cheaper, storeId, meal.portions) < mealCost(meal) - 1) {
        meal.recipeId = cheaper.id;
        changed = true;
        break;
      }
    }
    if (!changed) break;
  }

  // Якщо бюджет із запасом — додаємо преміальні страви, не виходячи за ліміт.
  if (mode === "reserve") {
    for (let i = 0; i < 12; i += 1) {
      const cheapest = [...selected]
        .filter((meal) => !overrides[meal.key])
        .sort((a, b) => mealCost(a) - mealCost(b))[0];
      if (!cheapest) break;
      const current = RECIPE_MAP[cheapest.recipeId];
      const usedElsewhere = new Set(
        selected.filter((other) => other !== cheapest).map((other) => other.recipeId),
      );
      const upgrade = allowedFor(cheapest.meal, profile)
        .filter((r) => r.premium && r.id !== current.id && !usedElsewhere.has(r.id))
        .sort((a, b) => recipeCost(b, storeId, cheapest.portions) - recipeCost(a, storeId, cheapest.portions))
        .find((r) => total() - mealCost(cheapest) + recipeCost(r, storeId, cheapest.portions) <= profile.budget);
      if (!upgrade) break;
      cheapest.recipeId = upgrade.id;
    }
  }

  const shoppingMap = new Map<string, number>();
  selected.forEach((meal) => {
    const recipe = RECIPE_MAP[meal.recipeId];
    recipe.ingredients.forEach((ing) => {
      // Salt, water and other staples are assumed to be at home already.
      if (PRODUCT_MAP[ing.productId]?.pantry) return;
      shoppingMap.set(ing.productId, (shoppingMap.get(ing.productId) ?? 0) + ing.grams * meal.portions);
    });
  });

  const shopping: ShoppingItem[] = [...shoppingMap.entries()]
    .map(([productId, exactAmount]) => {
      const amount = purchaseAmount(productId, exactAmount);
      return {
        productId,
        amount,
        unit: PRODUCT_MAP[productId]?.unit ?? "kg",
        cost: ingredientCost(productId, amount, storeId),
      };
    })
    .sort((a, b) => {
      const ca = PRODUCT_MAP[a.productId]?.category ?? "";
      const cb = PRODUCT_MAP[b.productId]?.category ?? "";
      return ca.localeCompare(cb, "uk") || (PRODUCT_MAP[b.productId]?.price ?? 0) - (PRODUCT_MAP[a.productId]?.price ?? 0);
    });

  const days: PlanDay[] = dayLabels(lang).map((label, index) => {
    const meals: PlannedMeal[] = selected
      .filter((meal) => meal.dayIndex === index)
      .map((meal) => {
        const recipe = RECIPE_MAP[meal.recipeId];
        return {
          key: meal.key,
          dayIndex: index,
          meal: meal.meal,
          scope: meal.scope,
          recipeId: meal.recipeId,
          portions: meal.portions,
          cost: recipeCost(recipe, storeId, meal.portions),
          nutrition: {
            kcal: recipe.nutrition.kcal * meal.portions,
            protein: recipe.nutrition.protein * meal.portions,
            fat: recipe.nutrition.fat * meal.portions,
            carbs: recipe.nutrition.carbs * meal.portions,
          },
        };
      });
    const cost = meals.reduce((sum, meal) => sum + meal.cost, 0);
    const portions = meals.reduce((sum, meal) => sum + meal.portions, 0);
    return {
      index,
      label,
      short: dayShort(lang)[index],
      meals,
      cost,
      portions,
      avgPortionCost: portions > 0 ? cost / portions : 0,
    };
  });

  const totalCost = shopping.reduce((sum, item) => sum + item.cost, 0);
  const weeklyKcal = days.reduce(
    (sum, day) => sum + day.meals.reduce((s, meal) => s + meal.nutrition.kcal, 0),
    0,
  );

  return {
    days,
    shopping,
    totalCost,
    perPersonCost: totalCost / factor,
    avgDailyKcal: weeklyKcal / 7,
    targetDailyKcal: calorieTarget(profile),
    peopleFactor: factor,
    budgetStatus: budgetInfo(profile, lang).id,
    itemCount: shopping.length,
  };
}

export function findReplacement(
  current: Recipe,
  profile: Profile,
  overrides: Record<string, string>,
  excludeKeys: string[] = [],
): Recipe | undefined {
  const storeId = profile.stores[0] ?? "atb";
  const currentCost = recipeCost(current, storeId);
  const candidates = allowedFor(current.meal, profile).filter(
    (r) => r.id !== current.id && !excludeKeys.includes(r.id),
  );
  if (candidates.length === 0) return undefined;

  // Keep the swap close to what is on the plate: same category (soup for soup,
  // salad for salad) and similar price/calories. Only fall back to the whole
  // meal when there is nothing comparable left.
  const sameCategory = candidates.filter((r) => r.category === current.category);
  const pool = sameCategory.length >= 2 ? sameCategory : candidates;
  const mode = budgetInfo(profile).id;
  const sorted = pool.sort((a, b) => {
    const da =
      Math.abs(recipeCost(a, storeId) - currentCost) +
      Math.abs(a.nutrition.kcal - current.nutrition.kcal) / 8;
    const db =
      Math.abs(recipeCost(b, storeId) - currentCost) +
      Math.abs(b.nutrition.kcal - current.nutrition.kcal) / 8;
    const ba = mode === "reserve" && a.premium ? -20 : mode === "base" && a.cheap ? -20 : 0;
    const bb = mode === "reserve" && b.premium ? -20 : mode === "base" && b.cheap ? -20 : 0;
    return da + ba - (db + bb);
  });
  const seed = hashString(current.id + Object.keys(overrides).length);
  return sorted[seed % Math.min(sorted.length, 4)];
}

export function mealTitle(meal: MealType, lang: Lang = "uk"): string {
  return mealLabels(lang)[meal];
}
