import { CATALOG_PRODUCTS, CATALOG_RECIPES, CATALOG_SOURCE } from "./catalog";
import { AUTHORED_RECIPE_I18N } from "./recipe-i18n";
import type { Product, Recipe, Store } from "./types";

export { CATALOG_SOURCE };

export const STORES: Store[] = [
  { id: "atb", name: "АТБ-Маркет", short: "АТБ", description: "Біля дому, низькі ціни", color: "#E53935", emoji: "🛒", factor: 1 },
  { id: "silpo", name: "Сільпо", short: "Сільпо", description: "Середні ціни, великий вибір", color: "#E4002B", emoji: "🧺", factor: 1.09 },
  { id: "novus", name: "Novus", short: "Novus", description: "Свіжість і якість щодня", color: "#67B931", emoji: "🥬", factor: 1.18 },
  { id: "varus", name: "Varus", short: "Varus", description: "Зручно та вигідно", color: "#005CA9", emoji: "🛍️", factor: 1.05 },
  { id: "auchan", name: "Ашан", short: "Ашан", description: "Гіпермаркет, низькі ціни", color: "#F2C200", emoji: "🏬", factor: 0.96 },
  { id: "fora", name: "Фора", short: "Фора", description: "Біля дому, зручно", color: "#E30613", emoji: "🏪", factor: 1.12 },
  { id: "eko", name: "Еко-Маркет", short: "Еко", description: "Екологічні продукти", color: "#3E9C5A", emoji: "🌿", factor: 1.28 },
  { id: "metro", name: "METRO", short: "METRO", description: "Закупівля для всієї сім’ї", color: "#E01A2B", emoji: "📦", factor: 0.94 },
];

export const CATEGORY_MEAT = "М'ясо, риба, яйця";
export const CATEGORY_VEG = "Овочі, фрукти та зелень";
export const CATEGORY_GROCERY = "Бакалія, крупи, макарони";
export const CATEGORY_DAIRY = "Молочні продукти та сири";
export const CATEGORY_OTHER = "Олія, соуси та спеції";

export const SHOPPING_CATEGORIES = [
  CATEGORY_MEAT,
  CATEGORY_VEG,
  CATEGORY_GROCERY,
  CATEGORY_DAIRY,
  CATEGORY_OTHER,
];

const PRODUCT_I18N: Record<string, { en: string; ru: string }> = {
  chicken_fillet: { en: "Chilled chicken fillet", ru: "Филе куриное охлаждённое" },
  chicken_thigh: { en: "Chicken thigh", ru: "Бедро куриное" },
  turkey_fillet: { en: "Turkey fillet", ru: "Филе индейки" },
  beef: { en: "Beef (shoulder)", ru: "Говядина (лопатка)" },
  pork: { en: "Pork (neck)", ru: "Свинина (шея)" },
  chicken_liver: { en: "Chicken liver", ru: "Печень куриная" },
  salmon: { en: "Salmon fillet", ru: "Лосось филе" },
  cod: { en: "Cod fillet", ru: "Треска филе" },
  tuna_can: { en: "Canned tuna, about 185 g", ru: "Тунец консервированный, ок. 185 г" },
  shrimp: { en: "Chilled shrimp", ru: "Креветки охлаждённые" },
  eggs: { en: "Chicken eggs, size L", ru: "Яйца куриные С0" },
  potatoes: { en: "Potatoes", ru: "Картофель" },
  carrots: { en: "Carrots", ru: "Морковь" },
  onions: { en: "Onions", ru: "Лук" },
  cabbage: { en: "White cabbage", ru: "Капуста белокочанная" },
  beets: { en: "Beetroot", ru: "Свёкла" },
  tomatoes: { en: "Tomatoes", ru: "Томаты" },
  cucumbers: { en: "Cucumbers", ru: "Огурцы" },
  pepper: { en: "Sweet pepper", ru: "Перец сладкий" },
  zucchini: { en: "Zucchini", ru: "Кабачок" },
  eggplant: { en: "Eggplant", ru: "Баклажан" },
  mushrooms: { en: "Button mushrooms", ru: "Грибы шампиньоны" },
  greens: { en: "Herbs (dill, parsley)", ru: "Зелень (укроп, петрушка)" },
  lettuce: { en: "Leaf lettuce", ru: "Салат листовой" },
  spinach: { en: "Spinach", ru: "Шпинат" },
  cilantro: { en: "Cilantro", ru: "Кинза" },
  broccoli: { en: "Broccoli", ru: "Брокколи" },
  frozen_veg: { en: "Frozen vegetable mix", ru: "Овощная смесь замороженная" },
  garlic: { en: "Garlic", ru: "Чеснок" },
  apples: { en: "Apples", ru: "Яблоки" },
  bananas: { en: "Bananas", ru: "Бананы" },
  lemons: { en: "Lemons", ru: "Лимоны" },
  oranges: { en: "Oranges", ru: "Апельсины" },
  avocado: { en: "Avocado", ru: "Авокадо" },
  buckwheat: { en: "Buckwheat groats", ru: "Гречка ядрица" },
  rice: { en: "Long-grain rice", ru: "Рис длиннозёрный" },
  pasta: { en: "Pasta", ru: "Макароны" },
  oats: { en: "Rolled oats", ru: "Овсяные хлопья" },
  millet: { en: "Millet", ru: "Пшено" },
  barley: { en: "Pearl barley", ru: "Перловка" },
  flour: { en: "Wheat flour", ru: "Мука пшеничная" },
  bread: { en: "Whole-grain bread, 400 g", ru: "Хлеб цельнозерновой, 400 г" },
  breadcrumbs: { en: "Breadcrumbs", ru: "Сухари панировочные" },
  chickpeas: { en: "Chickpeas", ru: "Нут" },
  lentils: { en: "Lentils", ru: "Чечевица" },
  canned_tomatoes: { en: "Canned tomatoes", ru: "Томаты консервированные" },
  olives: { en: "Olives", ru: "Оливки" },
  honey: { en: "Honey", ru: "Мёд" },
  nuts: { en: "Walnuts", ru: "Орехи грецкие" },
  peanut_butter: { en: "Peanut butter", ru: "Арахисовое масло" },
  sesame: { en: "Sesame seeds", ru: "Семена кунжута" },
  gluten_free_pasta: { en: "Gluten-free pasta", ru: "Макароны без глютена" },
  tofu: { en: "Tofu", ru: "Тофу" },
  soy_milk: { en: "Soy milk", ru: "Соевое молоко" },
  milk: { en: "Milk 2.5%", ru: "Молоко 2,5%" },
  kefir: { en: "Kefir 2.5%", ru: "Кефир 2,5%" },
  yogurt: { en: "Plain yogurt, 130 g", ru: "Йогурт натуральный, 130 г" },
  cottage_cheese: { en: "Cottage cheese 5%", ru: "Творог 5%" },
  cheese: { en: "Hard cheese", ru: "Сыр твёрдый" },
  butter: { en: "Butter 82.5%", ru: "Масло сливочное 82,5%" },
  sour_cream: { en: "Sour cream 20%", ru: "Сметана 20%" },
  olive_oil: { en: "Olive oil", ru: "Масло оливковое" },
  sunflower_oil: { en: "Sunflower oil", ru: "Масло подсолнечное" },
  soy_sauce: { en: "Soy sauce", ru: "Соевый соус" },
  vinegar: { en: "Apple cider vinegar", ru: "Уксус яблочный" },
  sugar: { en: "Sugar", ru: "Сахар" },
  water: { en: "Drinking water", ru: "Вода питьевая" },
  salt: { en: "Salt", ru: "Соль" },
  spices: { en: "Mixed spices", ru: "Специи универсальные" },
  pepper_spice: { en: "Ground pepper", ru: "Перец молотый" },
};

export const PRODUCTS: Product[] = [
  // М'ясо, риба, яйця
  { id: "chicken_fillet", name: "Філе куряче охолоджене", emoji: "🍗", category: CATEGORY_MEAT, unit: "kg", price: 189 },
  { id: "chicken_thigh", name: "Стегно куряче", emoji: "🍖", category: CATEGORY_MEAT, unit: "kg", price: 139 },
  { id: "turkey_fillet", name: "Філе індички", emoji: "🦃", category: CATEGORY_MEAT, unit: "kg", price: 249 },
  { id: "beef", name: "Яловичина (лопатка)", emoji: "🥩", category: CATEGORY_MEAT, unit: "kg", price: 359 },
  { id: "pork", name: "Свинина (шия)", emoji: "🥓", category: CATEGORY_MEAT, unit: "kg", price: 329 },
  { id: "chicken_liver", name: "Печінка куряча", emoji: "🫀", category: CATEGORY_MEAT, unit: "kg", price: 89 },
  { id: "salmon", name: "Лосось філе", emoji: "🐟", category: CATEGORY_MEAT, unit: "kg", price: 699, allergens: ["fish"] },
  { id: "cod", name: "Тріска філе", emoji: "🐠", category: CATEGORY_MEAT, unit: "kg", price: 399, allergens: ["fish"] },
  { id: "tuna_can", name: "Тунець консервований, бл. 185 г", emoji: "🥫", category: CATEGORY_MEAT, unit: "pcs", price: 69, allergens: ["fish"] },
  { id: "shrimp", name: "Креветки охолоджені", emoji: "🦐", category: CATEGORY_MEAT, unit: "kg", price: 629, allergens: ["seafood"] },
  { id: "eggs", name: "Яйця курячі С0", emoji: "🥚", category: CATEGORY_MEAT, unit: "pcs", price: 3.6, allergens: ["eggs"] },

  // Овочі, фрукти та зелень
  { id: "potatoes", name: "Картопля", emoji: "🥔", category: CATEGORY_VEG, unit: "kg", price: 28 },
  { id: "carrots", name: "Морква", emoji: "🥕", category: CATEGORY_VEG, unit: "kg", price: 32 },
  { id: "onions", name: "Цибуля", emoji: "🧅", category: CATEGORY_VEG, unit: "kg", price: 26 },
  { id: "cabbage", name: "Капуста білокачанна", emoji: "🥬", category: CATEGORY_VEG, unit: "kg", price: 24 },
  { id: "beets", name: "Буряк", emoji: "🫜", category: CATEGORY_VEG, unit: "kg", price: 30 },
  { id: "tomatoes", name: "Томати", emoji: "🍅", category: CATEGORY_VEG, unit: "kg", price: 79 },
  { id: "cucumbers", name: "Огірки", emoji: "🥒", category: CATEGORY_VEG, unit: "kg", price: 69 },
  { id: "pepper", name: "Перець солодкий", emoji: "🫑", category: CATEGORY_VEG, unit: "kg", price: 89 },
  { id: "zucchini", name: "Кабачок", emoji: "🥒", category: CATEGORY_VEG, unit: "kg", price: 39 },
  { id: "eggplant", name: "Баклажан", emoji: "🍆", category: CATEGORY_VEG, unit: "kg", price: 69 },
  { id: "mushrooms", name: "Гриби печериці", emoji: "🍄", category: CATEGORY_VEG, unit: "kg", price: 119 },
  { id: "greens", name: "Зелень (кріп, петрушка)", emoji: "🌿", category: CATEGORY_VEG, unit: "kg", price: 129 },
  { id: "lettuce", name: "Салат листовий", emoji: "🥬", category: CATEGORY_VEG, unit: "kg", price: 99 },
  { id: "spinach", name: "Шпинат", emoji: "🍃", category: CATEGORY_VEG, unit: "kg", price: 119 },
  { id: "cilantro", name: "Кінза", emoji: "🌱", category: CATEGORY_VEG, unit: "kg", price: 149 },
  { id: "broccoli", name: "Броколі", emoji: "🥦", category: CATEGORY_VEG, unit: "kg", price: 99 },
  { id: "frozen_veg", name: "Овочева суміш заморожена", emoji: "🧊", category: CATEGORY_VEG, unit: "kg", price: 89 },
  { id: "garlic", name: "Часник", emoji: "🧄", category: CATEGORY_VEG, unit: "kg", price: 89 },
  { id: "apples", name: "Яблука", emoji: "🍎", category: CATEGORY_VEG, unit: "kg", price: 42 },
  { id: "bananas", name: "Банани", emoji: "🍌", category: CATEGORY_VEG, unit: "kg", price: 39 },
  { id: "lemons", name: "Лимони", emoji: "🍋", category: CATEGORY_VEG, unit: "kg", price: 69, allergens: ["citrus"] },
  { id: "oranges", name: "Апельсини", emoji: "🍊", category: CATEGORY_VEG, unit: "kg", price: 59, allergens: ["citrus"] },
  { id: "avocado", name: "Авокадо", emoji: "🥑", category: CATEGORY_VEG, unit: "pcs", price: 49 },

  // Бакалія, крупи, макарони
  { id: "buckwheat", name: "Гречка ядриця", emoji: "🌾", category: CATEGORY_GROCERY, unit: "kg", price: 69 },
  { id: "rice", name: "Рис довгозернистий", emoji: "🍚", category: CATEGORY_GROCERY, unit: "kg", price: 59 },
  { id: "pasta", name: "Макарони", emoji: "🍝", category: CATEGORY_GROCERY, unit: "kg", price: 49, allergens: ["gluten"] },
  { id: "oats", name: "Вівсяні пластівці", emoji: "🥣", category: CATEGORY_GROCERY, unit: "kg", price: 59 },
  { id: "millet", name: "Пшоно", emoji: "🌾", category: CATEGORY_GROCERY, unit: "kg", price: 49 },
  { id: "barley", name: "Перловка", emoji: "🌾", category: CATEGORY_GROCERY, unit: "kg", price: 39, allergens: ["gluten"] },
  { id: "flour", name: "Борошно пшеничне", emoji: "🌾", category: CATEGORY_GROCERY, unit: "kg", price: 29, allergens: ["gluten"] },
  { id: "bread", name: "Хліб цільнозерновий, 400 г", emoji: "🍞", category: CATEGORY_GROCERY, unit: "pcs", price: 28, allergens: ["gluten"] },
  { id: "breadcrumbs", name: "Сухарі панірувальні", emoji: "🍞", category: CATEGORY_GROCERY, unit: "kg", price: 89, allergens: ["gluten"] },
  { id: "chickpeas", name: "Нут", emoji: "🫘", category: CATEGORY_GROCERY, unit: "kg", price: 89 },
  { id: "lentils", name: "Чечевиця", emoji: "🫘", category: CATEGORY_GROCERY, unit: "kg", price: 89 },
  { id: "canned_tomatoes", name: "Томати консервовані", emoji: "🥫", category: CATEGORY_GROCERY, unit: "kg", price: 79 },
  { id: "olives", name: "Оливки", emoji: "🫒", category: CATEGORY_GROCERY, unit: "kg", price: 249 },
  { id: "honey", name: "Мед", emoji: "🍯", category: CATEGORY_GROCERY, unit: "kg", price: 269, allergens: ["honey"] },
  { id: "nuts", name: "Горіхи волоські", emoji: "🌰", category: CATEGORY_GROCERY, unit: "kg", price: 399, allergens: ["nuts"] },
  { id: "peanut_butter", name: "Арахісове масло", emoji: "🥜", category: CATEGORY_GROCERY, unit: "kg", price: 349, allergens: ["peanut"] },
  { id: "sesame", name: "Насіння кунжуту", emoji: "🫓", category: CATEGORY_GROCERY, unit: "kg", price: 189, allergens: ["sesame"] },
  { id: "gluten_free_pasta", name: "Макарони без глютену", emoji: "🍝", category: CATEGORY_GROCERY, unit: "kg", price: 129 },
  { id: "tofu", name: "Тофу", emoji: "🧈", category: CATEGORY_GROCERY, unit: "kg", price: 169, allergens: ["soy"] },
  { id: "soy_milk", name: "Соеве молоко", emoji: "🥛", category: CATEGORY_GROCERY, unit: "l", price: 69, allergens: ["soy"] },

  // Молочні продукти та сири
  { id: "milk", name: "Молоко 2,5%", emoji: "🥛", category: CATEGORY_DAIRY, unit: "l", price: 39, allergens: ["milk"] },
  { id: "kefir", name: "Кефір 2,5%", emoji: "🥛", category: CATEGORY_DAIRY, unit: "l", price: 45, allergens: ["milk"] },
  { id: "yogurt", name: "Йогурт натуральний, 130 г", emoji: "🥣", category: CATEGORY_DAIRY, unit: "pcs", price: 22, allergens: ["milk"] },
  { id: "cottage_cheese", name: "Сир кисломолочний 5%", emoji: "🧀", category: CATEGORY_DAIRY, unit: "kg", price: 129, allergens: ["milk"] },
  { id: "cheese", name: "Сир твердий", emoji: "🧀", category: CATEGORY_DAIRY, unit: "kg", price: 329, allergens: ["milk"] },
  { id: "butter", name: "Масло вершкове 82,5%", emoji: "🧈", category: CATEGORY_DAIRY, unit: "kg", price: 249, allergens: ["milk"] },
  { id: "sour_cream", name: "Сметана 20%", emoji: "🥣", category: CATEGORY_DAIRY, unit: "kg", price: 109, allergens: ["milk"] },

  // Олія, соуси та спеції
  { id: "olive_oil", name: "Олія оливкова", emoji: "🫒", category: CATEGORY_OTHER, unit: "l", price: 349 },
  { id: "sunflower_oil", name: "Олія соняшникова", emoji: "🌻", category: CATEGORY_OTHER, unit: "l", price: 69 },
  { id: "soy_sauce", name: "Соєвий соус", emoji: "🍶", category: CATEGORY_OTHER, unit: "l", price: 129, allergens: ["soy"] },
  { id: "vinegar", name: "Оцет яблучний", emoji: "🍶", category: CATEGORY_OTHER, unit: "l", price: 39 },
  { id: "sugar", name: "Цукор", emoji: "🍬", category: CATEGORY_OTHER, unit: "kg", price: 35 },
  { id: "water", name: "Вода питна", emoji: "💧", category: CATEGORY_OTHER, unit: "l", price: 0, pantry: true },
  { id: "salt", name: "Сіль", emoji: "🧂", category: CATEGORY_OTHER, unit: "kg", price: 18, pantry: true },
  { id: "spices", name: "Спеції універсальні", emoji: "🌶️", category: CATEGORY_OTHER, unit: "pcs", price: 65 },
  { id: "pepper_spice", name: "Перець мелений", emoji: "🌶️", category: CATEGORY_OTHER, unit: "pcs", price: 55 },
].map((product): Product => {
  const text = PRODUCT_I18N[product.id];
  return (text ? { ...product, nameI18n: text } : product) as Product;
});

const CURATED_PRODUCT_IDS = new Set(PRODUCTS.map((p) => p.id));
const CATALOG_EXTRA_PRODUCTS = CATALOG_PRODUCTS.filter((p) => !CURATED_PRODUCT_IDS.has(p.id));

export const ALL_PRODUCTS: Product[] = [...PRODUCTS, ...CATALOG_EXTRA_PRODUCTS];

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(ALL_PRODUCTS.map((p) => [p.id, p]));

export const ALLERGENS = [
  { id: "nuts", name: "Горіхи", emoji: "🌰" },
  { id: "peanut", name: "Арахіс", emoji: "🥜" },
  { id: "milk", name: "Молоко", emoji: "🥛" },
  { id: "eggs", name: "Яйця", emoji: "🥚" },
  { id: "gluten", name: "Глютен", emoji: "🌾" },
  { id: "fish", name: "Риба", emoji: "🐟" },
  { id: "seafood", name: "Морепродукти", emoji: "🦐" },
  { id: "soy", name: "Соя", emoji: "🫘" },
  { id: "honey", name: "Мед", emoji: "🍯" },
  { id: "citrus", name: "Цитрусові", emoji: "🍊" },
  { id: "sesame", name: "Кунжут", emoji: "🫓" },
];

export const STOP_TAGS = [
  { id: "pork", label: "Свинина", emoji: "🥓" },
  { id: "mushrooms", label: "Гриби", emoji: "🍄" },
  { id: "eggplant", label: "Баклажани", emoji: "🍆" },
  { id: "beef", label: "Яловичина", emoji: "🥩" },
  { id: "onions", label: "Цибуля", emoji: "🧅" },
  { id: "cilantro", label: "Кінза", emoji: "🌱" },
  { id: "olives", label: "Оливки", emoji: "🫒" },
  { id: "chicken_liver", label: "Печінка", emoji: "🫀" },
  { id: "cottage_cheese", label: "Кисломолочний сир", emoji: "🧀" },
  { id: "barley", label: "Перловка", emoji: "🌾" },
];

export const EQUIPMENT = [
  { id: "stove", name: "Плита", emoji: "🔥" },
  { id: "oven", name: "Духовка", emoji: "♨️" },
  { id: "microwave", name: "Мікрохвильовка", emoji: "📡" },
  { id: "multicoocker", name: "Мультиварка", emoji: "🍲" },
  { id: "airfryer", name: "Аерогриль", emoji: "💨" },
  { id: "blender", name: "Блендер", emoji: "🥤" },
  { id: "steamer", name: "Пароварка", emoji: "♨️" },
  { id: "grill_pan", name: "Сковорода-гриль", emoji: "🍳" },
];

const n = (kcal: number, protein: number, fat: number, carbs: number) => ({ kcal, protein, fat, carbs });

const CORE_RECIPES: Recipe[] = [
  {
    id: "oat_banana", name: "Вівсянка з бананом і горіхами", meal: "breakfast", time: 8, emoji: "🥣",
    description: "Тепла вівсянка на молоці з бананом, горіхами та медом.",
    equipment: ["stove"], allergens: ["milk", "nuts", "honey"], nutrition: n(420, 16, 14, 58), cheap: true,
    ingredients: [{ productId: "oats", grams: 60 }, { productId: "milk", grams: 200 }, { productId: "bananas", grams: 80 }, { productId: "nuts", grams: 15 }, { productId: "honey", grams: 10 }],
    steps: ["Налийте молоко в кастрюлю, доведіть до кипіння.", "Додайте вівсянку, варіть 4 хвилини, помішуючи.", "Наріжте банан, додайте горіхи та мед.", "Подавайте теплим."],
  },
  {
    id: "omelette", name: "Омлет із сиром і зеленню", meal: "breakfast", time: 10, emoji: "🍳",
    description: "Пишний омлет із твердим сиром і свіжою зеленню.",
    equipment: ["stove"], allergens: ["eggs", "milk"], nutrition: n(390, 24, 28, 9),
    ingredients: [{ productId: "eggs", grams: 2 }, { productId: "milk", grams: 50 }, { productId: "cheese", grams: 30 }, { productId: "greens", grams: 10 }, { productId: "butter", grams: 5 }],
    steps: ["Збийте яйця з молоком.", "Натріть сир, подрібніть зелень.", "Смажте омлет на маслі 5–6 хвилин.", "Посипте сиром і зеленню, складіть навпіл."],
  },
  {
    id: "syrnyky", name: "Сирники зі сметаною", meal: "breakfast", time: 18, emoji: "🥞",
    description: "Класичні сирники з кисломолочного сиру.",
    equipment: ["stove"], allergens: ["milk", "eggs", "gluten"], nutrition: n(480, 28, 22, 38),
    ingredients: [{ productId: "cottage_cheese", grams: 150 }, { productId: "eggs", grams: 1 }, { productId: "flour", grams: 30 }, { productId: "sugar", grams: 10 }, { productId: "sour_cream", grams: 40 }, { productId: "sunflower_oil", grams: 5 }],
    steps: ["Розітріть сир із яйцем і цукром.", "Додайте борошно, сформуйте сирники.", "Смажте на олії до рум’яності.", "Подавайте зі сметаною."],
  },
  {
    id: "buckwheat_egg", name: "Гречка з яйцем і овочами", meal: "breakfast", time: 15, emoji: "🥚",
    description: "Поживна гречка з вареним яйцем і овочами.",
    equipment: ["stove"], allergens: ["eggs"], nutrition: n(430, 18, 14, 55), cheap: true,
    ingredients: [{ productId: "buckwheat", grams: 70 }, { productId: "eggs", grams: 1 }, { productId: "carrots", grams: 50 }, { productId: "onions", grams: 30 }, { productId: "sunflower_oil", grams: 8 }],
    steps: ["Відварте гречку.", "Варіть яйце 8 хвилин.", "Підсмажте цибулю з морквою.", "З’єднайте все разом."],
  },
  {
    id: "yogurt_berries", name: "Йогурт із яблуком і кунжутом", meal: "breakfast", time: 5, emoji: "🥛",
    description: "Швидкий сніданок із йогурту, яблука та насіння.",
    equipment: ["blender"], allergens: ["milk", "sesame"], nutrition: n(310, 12, 9, 46), cheap: true,
    ingredients: [{ productId: "yogurt", grams: 1 }, { productId: "apples", grams: 100 }, { productId: "sesame", grams: 10 }, { productId: "honey", grams: 8 }],
    steps: ["Наріжте яблуко кубиками.", "Змішайте йогурт із яблуком.", "Додайте мед і кунжут.", "Можна збити блендером до кремової текстури."],
  },
  {
    id: "tofu_scramble", name: "Тофу-яєчня зі шпинатом", meal: "breakfast", time: 12, emoji: "🍳",
    description: "Білкова яєчня з тофу та шпинатом.",
    equipment: ["stove"], allergens: ["soy", "eggs"], nutrition: n(360, 24, 22, 18),
    ingredients: [{ productId: "tofu", grams: 120 }, { productId: "eggs", grams: 1 }, { productId: "spinach", grams: 60 }, { productId: "olive_oil", grams: 8 }, { productId: "soy_sauce", grams: 10 }],
    steps: ["Натріть тофу на тертці.", "Смажте тофу з яйцем на олії.", "Додайте шпинат, тушкуйте 2 хвилини.", "Заправте соя-соусом."],
  },
  {
    id: "pancakes", name: "Млинці на кефірі", meal: "breakfast", time: 20, emoji: "🥞",
    description: "Ніжні млинці на кефірі з медом.",
    equipment: ["stove"], allergens: ["gluten", "milk", "eggs"], nutrition: n(460, 14, 18, 62),
    ingredients: [{ productId: "flour", grams: 80 }, { productId: "kefir", grams: 150 }, { productId: "eggs", grams: 1 }, { productId: "sugar", grams: 10 }, { productId: "sunflower_oil", grams: 8 }, { productId: "honey", grams: 10 }],
    steps: ["Змішайте кефір, яйце, цукор і борошно.", "Дайте тісту постояти 10 хвилин.", "Смажте млинці на олії.", "Подавайте з медом."],
  },
  {
    id: "avocado_toast", name: "Тост із авокадо та яйцем", meal: "breakfast", time: 8, emoji: "🥑",
    description: "Хрумкий тост із авокадо, яйцем і лимоном.",
    equipment: ["stove"], allergens: ["gluten", "eggs", "citrus"], nutrition: n(410, 15, 24, 38),
    ingredients: [{ productId: "bread", grams: 2 }, { productId: "avocado", grams: 0.5 }, { productId: "eggs", grams: 1 }, { productId: "lemons", grams: 10 }, { productId: "salt", grams: 2 }],
    steps: ["Підсушіть хліб на сухій сковороді.", "Розімніть авокадо з лимоном і сіллю.", "Варіть яйце 7 хвилин.", "Викладіть авокадо і яйце на тост."],
  },
  {
    id: "microwave_oats", name: "Вівсянка в мікрохвильовці", meal: "breakfast", time: 4, emoji: "⏱️",
    description: "Найшвидший сніданок без кастрюлі.",
    equipment: ["microwave"], allergens: ["milk"], nutrition: n(380, 13, 10, 58), cheap: true,
    ingredients: [{ productId: "oats", grams: 60 }, { productId: "milk", grams: 180 }, { productId: "bananas", grams: 70 }, { productId: "honey", grams: 8 }],
    steps: ["Змішайте вівсянку з молоком у мисці.", "Гріть 2 хвилини на максимумі.", "Додайте банан і мед.", "Перемішайте й подавайте."],
  },

  // Обіди
  {
    id: "borscht", name: "Борщ із курячим філе", meal: "lunch", time: 45, emoji: "🍲",
    description: "Наваристий борщ із куркою, буряком і сметаною.",
    equipment: ["stove"], allergens: ["milk"], nutrition: n(520, 38, 18, 52), cheap: true,
    ingredients: [{ productId: "chicken_fillet", grams: 90 }, { productId: "beets", grams: 80 }, { productId: "cabbage", grams: 80 }, { productId: "potatoes", grams: 100 }, { productId: "carrots", grams: 50 }, { productId: "onions", grams: 40 }, { productId: "canned_tomatoes", grams: 60 }, { productId: "sunflower_oil", grams: 10 }, { productId: "greens", grams: 10 }, { productId: "sour_cream", grams: 30 }],
    steps: ["Варіть куряче філе 25 хвилин, дістаньте й наріжте.", "Натріть буряк і моркву, підсмажте з цибулею.", "Додайте томати, поверніть м’ясо у бульйон.", "За 10 хвилин до готовності додайте капусту й картоплю.", "Подавайте зі сметаною та зеленню."],
  },
  {
    id: "chicken_buckwheat", name: "Куряче філе з гречкою", meal: "lunch", time: 25, emoji: "🍗",
    description: "Соковите філе з гречкою та овочами.",
    equipment: ["stove"], allergens: [], nutrition: n(560, 46, 16, 58), cheap: true,
    ingredients: [{ productId: "chicken_fillet", grams: 150 }, { productId: "buckwheat", grams: 80 }, { productId: "carrots", grams: 50 }, { productId: "onions", grams: 30 }, { productId: "sunflower_oil", grams: 10 }],
    steps: ["Відварте гречку.", "Наріжте філе смужками, смажте на олії.", "Додайте цибулю й моркву, тушкуйте 6 хвилин.", "Подавайте з гречкою."],
  },
  {
    id: "salmon_rice", name: "Лосось із рисом і броколі", meal: "lunch", time: 30, emoji: "🐟",
    description: "Запечений лосось із рисом і броколі.",
    equipment: ["oven"], allergens: ["fish", "citrus"], nutrition: n(620, 42, 30, 52), premium: true,
    ingredients: [{ productId: "salmon", grams: 150 }, { productId: "rice", grams: 70 }, { productId: "broccoli", grams: 120 }, { productId: "olive_oil", grams: 10 }, { productId: "lemons", grams: 15 }],
    steps: ["Розігрійте духовку до 200°C.", "Відварте рис і броколі.", "Змастіть рибу олією, запечіть 15 хвилин.", "Спробуйте лимоном перед подачею."],
  },
  {
    id: "pasta_tomato", name: "Паста з томатами та сиром", meal: "lunch", time: 20, emoji: "🍝",
    description: "Проста паста з томатним соусом і сиром.",
    equipment: ["stove"], allergens: ["gluten", "milk"], nutrition: n(540, 20, 18, 74), cheap: true,
    ingredients: [{ productId: "pasta", grams: 100 }, { productId: "canned_tomatoes", grams: 120 }, { productId: "cheese", grams: 40 }, { productId: "olive_oil", grams: 10 }, { productId: "garlic", grams: 5 }, { productId: "greens", grams: 10 }],
    steps: ["Відварте пасту до стану al dente.", "Підсмажте часник на олії, додайте томати.", "Тушкуйте соус 5 хвилин.", "Змішайте з пастою, посипте сиром."],
  },
  {
    id: "lentil_soup", name: "Чечевичний суп із овочами", meal: "lunch", time: 35, emoji: "🍲",
    description: "Поживний суп із чечевиці в мультиварці.",
    equipment: ["multicoocker"], allergens: [], nutrition: n(480, 24, 12, 66), cheap: true,
    ingredients: [{ productId: "lentils", grams: 80 }, { productId: "carrots", grams: 60 }, { productId: "potatoes", grams: 80 }, { productId: "onions", grams: 40 }, { productId: "canned_tomatoes", grams: 80 }, { productId: "sunflower_oil", grams: 8 }, { productId: "spices", grams: 3 }],
    steps: ["Завантажте всі інгредієнти в мультиварку.", "Додайте воду й запустіть режим «Суп».", "Готуйте 30 хвилин.", "Подавайте з зеленню."],
  },
  {
    id: "turkey_millet", name: "Індичка з пшеном", meal: "lunch", time: 30, emoji: "🦃",
    description: "Ніжна індичка з пшеном і кабачком.",
    equipment: ["stove"], allergens: [], nutrition: n(540, 45, 17, 55),
    ingredients: [{ productId: "turkey_fillet", grams: 140 }, { productId: "millet", grams: 80 }, { productId: "zucchini", grams: 100 }, { productId: "onions", grams: 30 }, { productId: "olive_oil", grams: 10 }],
    steps: ["Відварте пшоно.", "Наріжте індичку кубиками, смажте.", "Додайте цибулю й кабачок, тушкуйте.", "Подавайте з пшеном."],
  },
  {
    id: "cod_potatoes", name: "Тріска з картоплею", meal: "lunch", time: 35, emoji: "🐠",
    description: "Запечена тріска з картоплею й зеленню.",
    equipment: ["oven"], allergens: ["fish", "citrus"], nutrition: n(500, 40, 12, 58),
    ingredients: [{ productId: "cod", grams: 160 }, { productId: "potatoes", grams: 180 }, { productId: "lemons", grams: 15 }, { productId: "olive_oil", grams: 10 }, { productId: "greens", grams: 10 }],
    steps: ["Наріжте картоплю кружечками.", "Викладіть рибу поверх картоплі.", "Змастіть олією, запечіть 25 хвилин при 190°C.", "Полийте лимоном."],
  },
  {
    id: "chickpea_salad", name: "Салат із нутом і овочами", meal: "lunch", time: 15, emoji: "🥗",
    description: "Поживний салат із нутом, огірками й томатами.",
    equipment: [], allergens: ["citrus"], nutrition: n(450, 18, 16, 58), cheap: true,
    ingredients: [{ productId: "chickpeas", grams: 100 }, { productId: "cucumbers", grams: 80 }, { productId: "tomatoes", grams: 80 }, { productId: "lettuce", grams: 50 }, { productId: "olive_oil", grams: 12 }, { productId: "lemons", grams: 15 }],
    steps: ["Відварте нут або використайте консервований.", "Наріжте овочі.", "Змішайте всі інгредієнти.", "Заправте олією й лимоном."],
  },
  {
    id: "beef_barley", name: "Яловичина з перловкою", meal: "lunch", time: 45, emoji: "🥩",
    description: "Поживне рагу з яловичини й перловки.",
    equipment: ["multicoocker"], allergens: ["gluten"], nutrition: n(610, 44, 22, 58),
    ingredients: [{ productId: "beef", grams: 140 }, { productId: "barley", grams: 80 }, { productId: "carrots", grams: 60 }, { productId: "onions", grams: 40 }, { productId: "mushrooms", grams: 60 }, { productId: "sunflower_oil", grams: 10 }],
    steps: ["Наріжте м’ясо кубиками.", "Обсмажте з цибулею на олії.", "Додайте перловку, моркву, гриби й воду.", "Готуйте в мультиварці 40 хвилин."],
  },
  {
    id: "chicken_steam", name: "Парова курятина з овочами", meal: "lunch", time: 30, emoji: "♨️",
    description: "Дієтична курятина з броколі й картоплею на пару.",
    equipment: ["steamer"], allergens: [], nutrition: n(490, 44, 14, 46),
    ingredients: [{ productId: "chicken_fillet", grams: 150 }, { productId: "broccoli", grams: 120 }, { productId: "carrots", grams: 60 }, { productId: "potatoes", grams: 120 }, { productId: "olive_oil", grams: 8 }],
    steps: ["Наріжте овочі.", "Викладіть курятину й овочі в пароварку.", "Готуйте 25 хвилин.", "Збризніть олією перед подачею."],
  },
  {
    id: "tuna_salad", name: "Салат із тунцем і яйцем", meal: "lunch", time: 12, emoji: "🥗",
    description: "Швидкий білковий салат із тунцем.",
    equipment: [], allergens: ["fish", "eggs", "milk", "citrus"], nutrition: n(420, 34, 18, 24), cheap: true,
    ingredients: [{ productId: "tuna_can", grams: 1 }, { productId: "eggs", grams: 1 }, { productId: "lettuce", grams: 60 }, { productId: "cucumbers", grams: 70 }, { productId: "yogurt", grams: 1 }, { productId: "lemons", grams: 10 }],
    steps: ["Відварте яйце, наріжте.", "Злийте рідину з тунця.", "Змішайте з овочами й йогуртом.", "Заправте лимоном."],
  },
  {
    id: "microwave_rice_tuna", name: "Рис із тунцем у мікрохвильовці", meal: "lunch", time: 10, emoji: "📡",
    description: "Поживний обід, який готується за 10 хвилин.",
    equipment: ["microwave"], allergens: ["fish", "milk"], nutrition: n(470, 32, 14, 54), cheap: true,
    ingredients: [{ productId: "rice", grams: 80 }, { productId: "tuna_can", grams: 1 }, { productId: "canned_tomatoes", grams: 80 }, { productId: "cheese", grams: 30 }, { productId: "greens", grams: 10 }],
    steps: ["Відварте рис або розігрійте готову порцію.", "Додайте тунець і томати.", "Посипте сиром.", "Гріть 2 хвилини в мікрохвильовці."],
  },

  {
    id: "salmon_pan", name: "Лосось на сковороді зі шпинатом", meal: "lunch", time: 20, emoji: "🐟",
    description: "Ніжний лосось зі шпинатом на оливковій олії.",
    equipment: ["stove"], allergens: ["fish", "citrus"], nutrition: n(590, 44, 36, 20), premium: true,
    ingredients: [{ productId: "salmon", grams: 150 }, { productId: "spinach", grams: 100 }, { productId: "olive_oil", grams: 10 }, { productId: "lemons", grams: 12 }],
    steps: ["Обсушіть рибу паперовим рушником.", "Смажте на оливковій олії 3 хвилини з кожного боку.", "Додайте шпинат, тушкуйте 2 хвилини.", "Спробуйте лимоном."],
  },
  {
    id: "beef_steak", name: "Стейк із яловичини на сковороді", meal: "lunch", time: 25, emoji: "🥩",
    description: "Соковитий стейк із яловичини з картоплею.",
    equipment: ["stove"], allergens: [], nutrition: n(670, 52, 40, 34), premium: true,
    ingredients: [{ productId: "beef", grams: 180 }, { productId: "potatoes", grams: 150 }, { productId: "butter", grams: 15 }, { productId: "spices", grams: 4 }, { productId: "greens", grams: 10 }],
    steps: ["Дайте м’ясу досягти кімнатної температури.", "Обсмажте стейк на сильному вогні по 3 хвилини з кожного боку.", "Додайте масло й спеції.", "Відпочиньте 5 хвилин перед подачею."],
  },

  // Вечері
  {
    id: "baked_chicken", name: "Запечена куряча стегня з картоплею", meal: "dinner", time: 50, emoji: "🍗",
    description: "Рум’яна стегня з картоплею й морквою в духовці.",
    equipment: ["oven"], allergens: [], nutrition: n(640, 42, 32, 48),
    ingredients: [{ productId: "chicken_thigh", grams: 180 }, { productId: "potatoes", grams: 180 }, { productId: "carrots", grams: 60 }, { productId: "onions", grams: 40 }, { productId: "sunflower_oil", grams: 8 }, { productId: "spices", grams: 4 }],
    steps: ["Розігрійте духовку до 200°C.", "Наріжте картоплю й моркву.", "Викладіть м’ясо й овочі на деко.", "Запечіть 45 хвилин."],
  },
  {
    id: "omelette_veg", name: "Омлет із овочами", meal: "dinner", time: 15, emoji: "🍳",
    description: "Легка вечеря з омлету, кабачка й томатів.",
    equipment: ["stove"], allergens: ["eggs", "milk"], nutrition: n(430, 25, 28, 22),
    ingredients: [{ productId: "eggs", grams: 2 }, { productId: "zucchini", grams: 100 }, { productId: "tomatoes", grams: 80 }, { productId: "cheese", grams: 30 }, { productId: "olive_oil", grams: 8 }],
    steps: ["Наріжте овочі кубиками.", "Підсмажте овочі на олії.", "Залийте збитими яйцями.", "Посипте сиром і накрийте кришкою на 3 хвилини."],
  },
  {
    id: "fish_grill", name: "Риба на грилі з овочами", meal: "dinner", time: 25, emoji: "🐟",
    description: "Лосось із кабачком і перцем на сковороді-гриль.",
    equipment: ["grill_pan"], allergens: ["fish", "citrus"], nutrition: n(580, 42, 34, 28), premium: true,
    ingredients: [{ productId: "salmon", grams: 160 }, { productId: "zucchini", grams: 100 }, { productId: "pepper", grams: 80 }, { productId: "olive_oil", grams: 10 }, { productId: "lemons", grams: 15 }],
    steps: ["Розігрійте сковороду-гриль.", "Змастіть рибу й овочі олією.", "Смажте рибу 4 хвилини з кожного боку.", "Овочі смажте 6 хвилин, подавайте з лимоном."],
  },
  {
    id: "mushroom_pasta", name: "Паста з грибами", meal: "dinner", time: 25, emoji: "🍝",
    description: "Кремова паста з печерицями та сметаною.",
    equipment: ["stove"], allergens: ["gluten", "milk"], nutrition: n(560, 18, 20, 76),
    ingredients: [{ productId: "pasta", grams: 100 }, { productId: "mushrooms", grams: 120 }, { productId: "onions", grams: 40 }, { productId: "sour_cream", grams: 40 }, { productId: "olive_oil", grams: 10 }],
    steps: ["Відварте пасту.", "Підсмажте цибулю й гриби.", "Додайте сметану, тушкуйте 3 хвилини.", "Змішайте соус із пастою."],
  },
  {
    id: "airfryer_cutlets", name: "Котлетки в аерогрилі", meal: "dinner", time: 30, emoji: "💨",
    description: "Соковиті курячі котлетки без багато олії.",
    equipment: ["airfryer"], allergens: ["eggs", "gluten"], nutrition: n(520, 42, 24, 32),
    ingredients: [{ productId: "chicken_fillet", grams: 160 }, { productId: "eggs", grams: 1 }, { productId: "bread", grams: 1 }, { productId: "onions", grams: 30 }, { productId: "olive_oil", grams: 8 }],
    steps: ["Прокрутіть м’ясо з цибулею.", "Додайте яйце й розмочений хліб.", "Сформуйте котлетки.", "Готуйте в аерогрилі 18 хвилин при 180°C."],
  },
  {
    id: "tofu_veg", name: "Тофу з овочами на сковороді", meal: "dinner", time: 20, emoji: "🧈",
    description: "Тофу з перцем, броколі та кунжутом.",
    equipment: ["stove"], allergens: ["soy", "sesame"], nutrition: n(430, 26, 22, 34),
    ingredients: [{ productId: "tofu", grams: 160 }, { productId: "pepper", grams: 90 }, { productId: "broccoli", grams: 100 }, { productId: "soy_sauce", grams: 12 }, { productId: "sesame", grams: 8 }, { productId: "sunflower_oil", grams: 8 }],
    steps: ["Наріжте тофу кубиками.", "Смажте овочі на олії 6 хвилин.", "Додайте тофу й соя-соус.", "Посипте кунжутом."],
  },
  {
    id: "rice_egg", name: "Рис із яйцем і овочами", meal: "dinner", time: 20, emoji: "🍚",
    description: "Поживний рис із яйцем і овочевою сумішшю.",
    equipment: ["stove"], allergens: ["eggs", "soy"], nutrition: n(500, 17, 14, 76), cheap: true,
    ingredients: [{ productId: "rice", grams: 90 }, { productId: "eggs", grams: 1 }, { productId: "carrots", grams: 60 }, { productId: "frozen_veg", grams: 80 }, { productId: "soy_sauce", grams: 10 }, { productId: "sunflower_oil", grams: 8 }],
    steps: ["Відварте рис.", "Смажте овочі з яйцем.", "Додайте рис і соя-соус.", "Перемішайте й подавайте."],
  },
  {
    id: "cottage_herbs", name: "Сир із зеленню та яйцем", meal: "dinner", time: 10, emoji: "🧀",
    description: "Швидка вечеря з кисломолочного сиру.",
    equipment: ["microwave"], allergens: ["milk", "eggs"], nutrition: n(380, 30, 24, 12),
    ingredients: [{ productId: "cottage_cheese", grams: 180 }, { productId: "eggs", grams: 1 }, { productId: "greens", grams: 20 }, { productId: "sour_cream", grams: 30 }, { productId: "salt", grams: 2 }],
    steps: ["Змішайте сир із яйцем.", "Додайте зелень і сіль.", "Гріть 2 хвилини в мікрохвильовці.", "Заправте сметаною."],
  },
  {
    id: "soup_microwave", name: "Швидкий овочевий суп", meal: "dinner", time: 12, emoji: "🍲",
    description: "Легкий суп із заморожених овочів.",
    equipment: ["microwave"], allergens: [], nutrition: n(330, 9, 8, 56), cheap: true,
    ingredients: [{ productId: "potatoes", grams: 120 }, { productId: "carrots", grams: 50 }, { productId: "canned_tomatoes", grams: 80 }, { productId: "frozen_veg", grams: 80 }, { productId: "sunflower_oil", grams: 6 }, { productId: "spices", grams: 3 }],
    steps: ["Наріжте картоплю й моркву дрібно.", "Залийте водою, гріть 6 хвилин.", "Додайте томати й овочеву суміш.", "Гріть ще 4 хвилини, заправте олією."],
  },
  {
    id: "shrimp_pan", name: "Креветки на сковороді з перцем", meal: "dinner", time: 15, emoji: "🦐",
    description: "Швидка преміальна вечеря з креветками.",
    equipment: ["stove"], allergens: ["seafood", "citrus"], nutrition: n(470, 45, 24, 18), premium: true,
    ingredients: [{ productId: "shrimp", grams: 180 }, { productId: "pepper", grams: 100 }, { productId: "olive_oil", grams: 10 }, { productId: "garlic", grams: 5 }, { productId: "lemons", grams: 10 }],
    steps: ["Розігрійте олію з часником.", "Смажте креветки 2 хвилини з кожного боку.", "Додайте перець, тушкуйте 3 хвилини.", "Заправте лимоном."],
  },
  {
    id: "avocado_chicken", name: "Куряче філе з авокадо", meal: "dinner", time: 20, emoji: "🥑",
    description: "Соковите філе з авокадо й салатом.",
    equipment: ["stove"], allergens: ["citrus"], nutrition: n(560, 46, 30, 32), premium: true,
    ingredients: [{ productId: "chicken_fillet", grams: 160 }, { productId: "avocado", grams: 1 }, { productId: "lettuce", grams: 60 }, { productId: "olive_oil", grams: 10 }, { productId: "lemons", grams: 10 }],
    steps: ["Смажте філе на оливковій олії.", "Наріжте авокадо.", "Викладіть салат, рибу й авокадо на тарілку.", "Заправте лимоном."],
  },
  {
    id: "pork_apple", name: "Свинина з яблуками", meal: "dinner", time: 45, emoji: "🍖",
    description: "Запечена свинина з яблуками й картоплею.",
    equipment: ["oven"], allergens: [], nutrition: n(680, 44, 38, 44),
    ingredients: [{ productId: "pork", grams: 170 }, { productId: "apples", grams: 120 }, { productId: "onions", grams: 40 }, { productId: "potatoes", grams: 150 }, { productId: "sunflower_oil", grams: 8 }],
    steps: ["Розігрійте духовку до 190°C.", "Наріжте м’ясо, яблука й картоплю.", "Викладіть на деко з цибулею.", "Запечіть 40 хвилин."],
  },
];

// Curated recipes are written without a category; the catalog uses one for
// filtering and for suggesting a similar dish when the user swaps a meal.
const CORE_CATEGORIES: Record<string, string> = {
  oat_banana: "breakfast",
  omelette: "breakfast",
  syrnyky: "breakfast",
  buckwheat_egg: "breakfast",
  yogurt_berries: "breakfast",
  tofu_scramble: "breakfast",
  pancakes: "breakfast",
  avocado_toast: "breakfast",
  microwave_oats: "breakfast",
  borscht: "soup",
  chicken_buckwheat: "main",
  salmon_rice: "main",
  pasta_tomato: "main",
  lentil_soup: "soup",
  turkey_millet: "main",
  cod_potatoes: "main",
  chickpea_salad: "salad",
  beef_barley: "main",
  chicken_steam: "main",
  tuna_salad: "salad",
  microwave_rice_tuna: "main",
  salmon_pan: "main",
  beef_steak: "main",
  baked_chicken: "main",
  omelette_veg: "main",
  fish_grill: "main",
  mushroom_pasta: "main",
  airfryer_cutlets: "main",
  tofu_veg: "main",
  rice_egg: "main",
  cottage_herbs: "main",
  soup_microwave: "soup",
  shrimp_pan: "main",
  avocado_chicken: "main",
  pork_apple: "main",
};
for (const recipe of CORE_RECIPES) {
  recipe.category = CORE_CATEGORIES[recipe.id] ?? recipe.category;
  recipe.servings = 1;
  const text = AUTHORED_RECIPE_I18N[recipe.id];
  if (text) recipe.i18n = text;
}

export const RECIPES: Recipe[] = [...CORE_RECIPES, ...CATALOG_RECIPES];

export const PLANNER_RECIPES: Recipe[] = RECIPES.filter((r) => r.plannable !== false);

export const RECIPE_MAP: Record<string, Recipe> = Object.fromEntries(RECIPES.map((r) => [r.id, r]));

export const DAY_LABELS = ["Понеділок", "Вівторок", "Середа", "Четвер", "П’ятниця", "Субота", "Неділя"];
export const DAY_SHORT = ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "НД"];

export const MEAL_LABELS: Record<string, string> = {
  breakfast: "Сніданок",
  lunch: "Обід",
  dinner: "Вечеря",
};

export const MEAL_EMOJI: Record<string, string> = {
  breakfast: "🌅",
  lunch: "☀️",
  dinner: "🌙",
};
