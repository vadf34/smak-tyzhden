export type MealType = "breakfast" | "lunch" | "dinner";
export type Unit = "kg" | "l" | "pcs";

export type Store = {
  id: string;
  name: string;
  short: string;
  description: string;
  color: string;
  emoji: string;
  factor: number;
};

export type Product = {
  id: string;
  name: string;
  emoji: string;
  category: string;
  unit: Unit;
  price: number; // base price in UAH per unit (ATB level)
  allergens?: string[];
  pantry?: boolean; // never needs buying (water, salt)
};

export type RecipeIngredient = {
  productId: string;
  grams: number; // grams or ml per portion; for pcs use grams = pcs count
};

export type Nutrition = { kcal: number; protein: number; fat: number; carbs: number };

export type Recipe = {
  id: string;
  name: string;
  meal: MealType;
  time: number;
  emoji: string;
  image?: string;
  description: string;
  equipment: string[];
  allergens: string[];
  nutrition: Nutrition;
  ingredients: RecipeIngredient[];
  steps: string[];
  premium?: boolean;
  cheap?: boolean;
  contains?: string[]; // product ids for stop-product checks
  category?: string; // breakfast, soup, salad, main, dessert…
  country?: string;
  plannable?: boolean;
  servings?: number;
  difficulty?: string;
  diets?: string[];
  photoAuthor?: string;
  photoLicense?: string;
};

export type MealSelection = Record<MealType, boolean>;

export type Profile = {
  stores: string[];
  adults: number;
  children: { id: string; age: number }[];
  meals: { personal: MealSelection; family: MealSelection };
  budget: number;
  allergies: string[];
  stopProducts: string[];
  equipment: string[];
};

export type PlannedMeal = {
  key: string;
  dayIndex: number;
  meal: MealType;
  scope: "personal" | "family";
  recipeId: string;
  portions: number; // portion multiplier (1 = one adult portion)
  cost: number;
  nutrition: Nutrition;
};

export type ShoppingItem = {
  productId: string;
  // Для kg/l — грами/мл (300 = 300 г), для pcs — ціла кількість штук.
  // Заокруглено для покупки: вага/об’єм до 10 г/мл, штуки — вгору.
  amount: number;
  unit: Unit;
  cost: number;
};

export type PlanDay = {
  index: number;
  label: string;
  short: string;
  meals: PlannedMeal[];
  cost: number;
  portions: number;
  avgPortionCost: number;
};

export type Plan = {
  days: PlanDay[];
  shopping: ShoppingItem[];
  totalCost: number;
  perPersonCost: number;
  avgDailyKcal: number;
  targetDailyKcal: number;
  peopleFactor: number;
  budgetStatus: "base" | "optimal" | "reserve";
  itemCount: number;
};
