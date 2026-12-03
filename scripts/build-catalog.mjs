// Builds lib/catalog.ts from the UniTools World Recipes dataset (CC BY-SA 4.0).
// Products and prices are derived locally so the planner can cost every recipe
// with Ukrainian supermarket prices; text comes from scripts/data/uk.json.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const data = JSON.parse(fs.readFileSync(path.join(root, "scripts/data/unitools.json"), "utf8"));
const uk = JSON.parse(fs.readFileSync(path.join(root, "scripts/data/uk.json"), "utf8"));
const ukEn = fs.existsSync(path.join(root, "scripts/data/uk-en.json"))
  ? JSON.parse(fs.readFileSync(path.join(root, "scripts/data/uk-en.json"), "utf8"))
  : {};
// Photos found for the recipes UniTools ships without one.
const extraPhotos = fs.existsSync(path.join(root, "scripts/data/photos-extra.json"))
  ? JSON.parse(fs.readFileSync(path.join(root, "scripts/data/photos-extra.json"), "utf8"))
  : {};
const photoDir = path.join(root, "public/recipes");
const hasPhoto = (slug) => {
  const file = path.join(photoDir, `${slug}.webp`);
  return fs.existsSync(file) && fs.statSync(file).size > 1024;
};

const tr = (ru) => {
  const value = (ru ?? "").trim();
  if (!value) return "";
  return (uk[value] ?? value).replace(/'/g, "’");
};
const trEn = (en) => {
  const value = (en ?? "").trim();
  if (!value) return "";
  return (ukEn[value] ?? value).replace(/'/g, "’");
};

// Prices/units of the curated products from lib/data.ts that dataset
// ingredients are folded into (so the shopping list stays compact).
const EXISTING = {
  salt: { unit: "kg", price: 18, category: "other", emoji: "🧂", pantry: true },
  onions: { unit: "kg", price: 26, category: "veg", emoji: "🧅" },
  olive_oil: { unit: "l", price: 349, category: "other", emoji: "🫒" },
  sunflower_oil: { unit: "l", price: 69, category: "other", emoji: "🌻" },
  garlic: { unit: "kg", price: 89, category: "veg", emoji: "🧄" },
  flour: { unit: "kg", price: 29, category: "grocery", emoji: "🌾", allergens: ["gluten"] },
  butter: { unit: "kg", price: 249, category: "dairy", emoji: "🧈", allergens: ["milk"] },
  eggs: { unit: "pcs", price: 3.6, category: "meat", emoji: "🥚", allergens: ["eggs"] },
  sugar: { unit: "kg", price: 35, category: "other", emoji: "🍬" },
  potatoes: { unit: "kg", price: 28, category: "veg", emoji: "🥔" },
  rice: { unit: "kg", price: 59, category: "grocery", emoji: "🍚" },
  tomatoes: { unit: "kg", price: 79, category: "veg", emoji: "🍅" },
  water: { unit: "l", price: 0, category: "other", emoji: "💧", pantry: true },
  beef: { unit: "kg", price: 359, category: "meat", emoji: "🥩" },
  milk: { unit: "l", price: 39, category: "dairy", emoji: "🥛", allergens: ["milk"] },
  chicken_thigh: { unit: "kg", price: 139, category: "meat", emoji: "🍖" },
  lemons: { unit: "kg", price: 69, category: "veg", emoji: "🍋", allergens: ["citrus"] },
  carrots: { unit: "kg", price: 32, category: "veg", emoji: "🥕" },
  pepper_spice: { unit: "kg", price: 450, category: "other", emoji: "🌶️" },
  greens: { unit: "kg", price: 129, category: "veg", emoji: "🌿" },
  vinegar: { unit: "l", price: 39, category: "other", emoji: "🍶" },
  pork: { unit: "kg", price: 329, category: "meat", emoji: "🥓" },
  cheese: { unit: "kg", price: 329, category: "dairy", emoji: "🧀", allergens: ["milk"] },
  cabbage: { unit: "kg", price: 24, category: "veg", emoji: "🥬" },
  olives: { unit: "kg", price: 249, category: "grocery", emoji: "🫒" },
  bread: { unit: "pcs", price: 28, category: "grocery", emoji: "🍞", allergens: ["gluten"] },
  chickpeas: { unit: "kg", price: 89, category: "grocery", emoji: "🫘" },
  lentils: { unit: "kg", price: 89, category: "grocery", emoji: "🫘" },
  honey: { unit: "kg", price: 269, category: "grocery", emoji: "🍯", allergens: ["honey"] },
  soy_sauce: { unit: "l", price: 129, category: "other", emoji: "🍶", allergens: ["soy"] },
  nuts: { unit: "kg", price: 399, category: "grocery", emoji: "🌰", allergens: ["nuts"] },
  sour_cream: { unit: "kg", price: 109, category: "dairy", emoji: "🥣", allergens: ["milk"] },
  mushrooms: { unit: "kg", price: 119, category: "veg", emoji: "🍄" },
  spinach: { unit: "kg", price: 119, category: "veg", emoji: "🍃" },
  sesame: { unit: "kg", price: 189, category: "grocery", emoji: "🫓", allergens: ["sesame"] },
  tofu: { unit: "kg", price: 169, category: "grocery", emoji: "🧈", allergens: ["soy"] },
  oats: { unit: "kg", price: 59, category: "grocery", emoji: "🥣" },
  barley: { unit: "kg", price: 39, category: "grocery", emoji: "🌾", allergens: ["gluten"] },
  apples: { unit: "kg", price: 42, category: "veg", emoji: "🍎" },
  bananas: { unit: "kg", price: 39, category: "veg", emoji: "🍌" },
  oranges: { unit: "kg", price: 59, category: "veg", emoji: "🍊", allergens: ["citrus"] },
  avocado: { unit: "pcs", price: 49, category: "veg", emoji: "🥑" },
  pasta: { unit: "kg", price: 49, category: "grocery", emoji: "🍝", allergens: ["gluten"] },
  cottage_cheese: { unit: "kg", price: 129, category: "dairy", emoji: "🧀", allergens: ["milk"] },
  kefir: { unit: "l", price: 45, category: "dairy", emoji: "🥛", allergens: ["milk"] },
  shrimp: { unit: "kg", price: 629, category: "meat", emoji: "🦐", allergens: ["seafood"] },
  salmon: { unit: "kg", price: 699, category: "meat", emoji: "🐟", allergens: ["fish"] },
  cod: { unit: "kg", price: 399, category: "meat", emoji: "🐠", allergens: ["fish"] },
  turkey_fillet: { unit: "kg", price: 249, category: "meat", emoji: "🦃" },
  beets: { unit: "kg", price: 30, category: "veg", emoji: "🫜" },
  cucumbers: { unit: "kg", price: 69, category: "veg", emoji: "🥒" },
  pepper: { unit: "kg", price: 89, category: "veg", emoji: "🫑" },
  zucchini: { unit: "kg", price: 39, category: "veg", emoji: "🥒" },
  eggplant: { unit: "kg", price: 69, category: "veg", emoji: "🍆" },
  frozen_veg: { unit: "kg", price: 89, category: "veg", emoji: "🧊" },
  broccoli: { unit: "kg", price: 99, category: "veg", emoji: "🥦" },
  buckwheat: { unit: "kg", price: 69, category: "grocery", emoji: "🌾" },
  millet: { unit: "kg", price: 49, category: "grocery", emoji: "🌾" },
  breadcrumbs: { unit: "kg", price: 89, category: "grocery", emoji: "🍞", allergens: ["gluten"] },
};

const MAP = {
  salt: "salt", coarsesalt: "salt", doughsalt: "salt",
  onion: "onions", onions: "onions", shallot: "onions", shallots: "onions", redonion: "onions",
  oil: "olive_oil", oliveoil: "olive_oil",
  fryoil: "sunflower_oil", sauceoil: "sunflower_oil",
  garlic: "garlic",
  flour: "flour", wholemeal: "flour",
  butter: "butter", doughbutter: "butter", fillingbutter: "butter", laminatingbutter: "butter",
  egg: "eggs", eggs: "eggs", eggyolk: "eggs", yolks: "eggs", eggwhite: "eggs", whites: "eggs",
  fillingeggs: "eggs", doughegg: "eggs",
  sugar: "sugar", topsugar: "sugar", coatingsugar: "sugar", fillingsugar: "sugar",
  pearlsugar: "sugar", brownsugar: "sugar", rocksugar: "sugar", palmsugar: "sugar",
  potato: "potatoes", potatoes: "potatoes", criolla: "potatoes", sabanera: "potatoes",
  pastusa: "potatoes", potatofirst: "potatoes", potatosecond: "potatoes",
  rice: "rice",
  tomato: "tomatoes", tomatoes: "tomatoes",
  water: "water", icewater: "water", coldwater: "water",
  beef: "beef", beefmince: "beef", beefshank: "beef", beefshin: "beef", shortribs: "beef",
  brisket: "beef", steak: "beef", bones: "beef", marrowbones: "beef", tripe: "beef",
  milk: "milk", bechamelmilk: "milk",
  chicken: "chicken_thigh", chickenbones: "chicken_thigh", wings: "chicken_thigh",
  lemon: "lemons", lemonpeel: "lemons", lemonzest: "lemons",
  carrot: "carrots",
  pepper: "pepper_spice", blackpepper: "pepper_spice", pepper2: "pepper_spice",
  peppercorns: "pepper_spice",
  parsley: "greens", dill: "greens", cilantro: "greens", culantro: "greens",
  greens: "greens", herbs: "greens", chives: "greens", freshmint: "greens",
  vinegar: "vinegar",
  pork: "pork", porkshoulder: "pork", porkbelly: "pork", porkmince: "pork",
  porkribs: "pork", ribs: "pork", smokedribs: "pork", smoked: "pork",
  porkfat: "pork", salo: "pork", saltpork: "pork", fat: "pork",
  cheese: "cheese", parmesan: "cheese", pecorino: "cheese", gruyere: "cheese",
  bluecheese: "cheese",
  cabbage: "cabbage", sauerkraut: "cabbage", souredcabbage: "cabbage", redcabbage: "cabbage",
  olives: "olives",
  bread: "bread", baguette: "bread", ryebread: "bread", flatbread: "bread", pita: "bread",
  buns: "bread", roti: "bread", somun: "bread", tortillas: "bread", tostadas: "bread",
  breadcrumbs: "breadcrumbs", panko: "breadcrumbs",
  chickpeas: "chickpeas",
  lentils: "lentils", splitpeas: "lentils",
  honey: "honey",
  soy: "soy_sauce", soysauce: "soy_sauce", darksoy: "soy_sauce",
  walnuts: "nuts",
  sourcream: "sour_cream", souredcream: "sour_cream", kajmak: "sour_cream",
  mushrooms: "mushrooms", shiitake: "mushrooms",
  spinach: "spinach",
  sesame: "sesame", sesameseeds: "sesame",
  tofu: "tofu",
  oats: "oats",
  barley: "barley",
  apples: "apples", apple: "apples",
  bananas: "bananas", greenbanana: "bananas", plantain: "bananas",
  oranges: "oranges", orangezest: "oranges", orange: "oranges",
  avocado: "avocado",
  spaghetti: "pasta", macaroni: "pasta", bucatini: "pasta", vermicelli: "pasta",
  noodles: "pasta", ricenoodles: "pasta", eggnoodles: "pasta", sheets: "pasta",
  cottage: "cottage_cheese", curd: "cottage_cheese", curdcheese: "cottage_cheese",
  kefir: "kefir", buttermilk: "kefir", matsoni: "kefir",
  shrimp: "shrimp", prawns: "shrimp",
  salmon: "salmon", salmonbones: "salmon",
  cod: "cod", codfish: "cod", saltfish: "cod",
  turkey: "turkey_fillet",
  beetroot: "beets", beets: "beets",
  cucumber: "cucumbers", cucumbers: "cucumbers",
  sweetpepper: "pepper", peppers: "pepper", redpepper: "pepper", greenpepper: "pepper",
  zucchini: "zucchini", courgette: "zucchini",
  aubergine: "eggplant",
  broccoli: "broccoli",
};

// Auto product pricing rules: [regexp, price, category, emoji, piece?]
// Price is per kg / per litre / per piece depending on the chosen unit.
const RULES = [
  [/sparkling ?water|газован/, 25, "other", "💧"],
  [/rose ?water|рожев.*вод/, 249, "other", "🌹"],
  [/watercress|br[èe]des|mafana|waterleaf|water ?lily/, 129, "veg", "🌿"],
  [/tomato ?paste|томатн.*паст|tomatopaste/, 129, "other", "🥫"],
  [/tomato ?sauce|томатн.*соус|ketchup|кетчуп/, 89, "other", "🥫"],
  [/peanut ?butter|арахісов.*масл/, 349, "grocery", "🥜"],
  [/garam ?masala|гарам ?масала/, 700, "spice", "🌿"],
  [/sesame ?oil|кунжутн.*олі/, 299, "other", "🫒"],
  [/fish ?sauce|рибн.*соус/, 199, "other", "🍶"],
  [/oyster ?sauce|устричн/, 249, "other", "🍶"],
  [/coconut ?milk|кокосов.*молок/, 79, "grocery", "🥥"],
  [/soy ?sauce|соєв/, 129, "other", "🍶"],
  [/paprika|паприк/, 500, "spice", "🌶️"],
  [/bay ?leaf|лавров/, 300, "spice", "🌿"],
  [/cinnamon|кориц/, 600, "spice", "🌿"],
  [/cardamom|кардамон/, 1200, "spice", "🌿"],
  [/nutmeg|мускат/, 900, "spice", "🌰"],
  [/clove|гвоздик/, 900, "spice", "🌿"],
  [/saffron|шафран/, 60000, "spice", "🌸"],
  [/vanilla|ваніл/, 3000, "spice", "🍦"],
  [/cardamom|кардамон/, 1200, "spice", "🌰"],
  [/caviar|roe|ікр/, 900, "fish", "🐟"],
  [/salmon|лосос/, 699, "fish", "🐟"],
  [/pine ?nut|кедров/, 899, "grocery", "🌰"],
  [/shrimp|prawn|кревет/, 629, "fish", "🦐"],
  [/cognac|коньяк/, 699, "grocery", "🥃"],
  [/pistachio|фісташ/, 699, "grocery", "🌰"],
  [/beef|яловичин|говядин|телят|veal/, 379, "meat", "🥩"],
  [/lamb|mutton|баранин|ягнят/, 429, "meat", "🍖"],
  [/rabbit|кролик/, 399, "meat", "🍖"],
  [/duck|качк|утк/, 319, "meat", "🦆"],
  [/goose|гус/, 349, "meat", "🦢"],
  [/ham|хамон|шинк/, 349, "meat", "🍖"],
  [/sausage|ковбас|salami|салямі|chorizo|чорізо|morcilla/, 269, "meat", "🌭"],
  [/bacon|бекон|pancetta|панчет|guanciale|гуанчал/, 299, "meat", "🥓"],
  [/pork|свинин/, 329, "meat", "🥓"],
  [/chicken|курк|курч|курят|chicken/, 189, "meat", "🍗"],
  [/turkey|індич/, 249, "meat", "🦃"],
  [/liver|печінк/, 89, "meat", "🫀"],
  [/fish|риб|тріск|cod|carp|короп|herring|оселед|тунец|tuna|mackerel|скумбр/, 299, "fish", "🐟"],
  [/mussel|міді|clam|устриц|oyster|squid|кальмар|cuttlefish|восьминіг|octopus/, 349, "fish", "🦑"],
  [/milk|молок/, 45, "dairy", "🥛"],
  [/cream|вершк|сметан|sour ?cream/, 119, "dairy", "🥣"],
  [/cheese|сир|feta|фета|brynza|бринза|mozzarella|моцарел|mascarpone|маскарпоне|paneer|halloumi|халумі|suluguni|сулугуні|parmesan|пармезан/, 329, "dairy", "🧀"],
  [/yog|йогурт|кефір|kefir/, 129, "dairy", "🥣"],
  [/butter|масл/, 249, "dairy", "🧈"],
  [/ghee|топлен/, 399, "dairy", "🧈"],
  [/condensed|згущ|evaporated/, 149, "dairy", "🥛"],
  [/egg|яйц/, 3.6, "meat", "🥚", true],
  [/walnut|горіх|nut|peanut|арахіс|almond|мигдал|cashew|кеш'ю|hazelnut|ліщин|chestnut|каштан/, 449, "grocery", "🌰"],
  [/pumpkin ?seed|гарбузове насін|sunflower ?seed|насін/, 249, "grocery", "🌻"],
  [/coconut|кокос/, 249, "grocery", "🥥"],
  [/chocolate|шоколад/, 299, "grocery", "🍫"],
  [/cocoa|какао/, 349, "grocery", "🍫"],
  [/coffee|кав/, 899, "grocery", "☕"],
  [/tea|чай/, 499, "grocery", "🍵"],
  [/honey|мед/, 269, "grocery", "🍯"],
  [/jam|jam|варен|повидл|конфітюр/, 149, "grocery", "🍓"],
  [/raisin|ізюм|родзинк|prune|чорнослив|date|фінік|apricot|абрикос|jujube|сухофрукт/, 199, "grocery", "🍇"],
  [/olive|оливк/, 249, "grocery", "🫒"],
  [/caper|каперс/, 399, "grocery", "🫒"],
  [/pickle|маринован|gherkin|огіроч/, 89, "grocery", "🥒"],
  [/rice|рис/, 69, "grocery", "🍚"],
  [/buckwheat|греч/, 69, "grocery", "🌾"],
  [/oat|вівсян|вівс/, 59, "grocery", "🥣"],
  [/barley|перлов/, 39, "grocery", "🌾"],
  [/bulgur|булгур|couscous|кускус|cracked ?wheat/, 79, "grocery", "🌾"],
  [/millet|пшон/, 49, "grocery", "🌾"],
  [/semolina|манн/, 39, "grocery", "🌾"],
  [/cornmeal|кукурудз|maize|masa|masarepa|polenta|hominy/, 45, "grocery", "🌽"],
  [/flour|борошн/, 29, "grocery", "🌾"],
  [/pasta|макарон|spaghetti|спагет|noodle|лапш|vermicelli|вермішел|bucatini/, 59, "grocery", "🍝"],
  [/bread|хліб|baguette|багет|pita|піта|flatbread|лепьош|roti|somun|bun|булочк|tortilla|тортіль/, 30, "grocery", "🍞"],
  [/pastry|тісто|filo|філо|puff|shortcrust|yufka|dough/, 120, "grocery", "🥐"],
  [/breadcrumb|сухар|panko/, 89, "grocery", "🍞"],
  [/starch|крохмал|cornflour|tapioca|arrowroot/, 99, "grocery", "🥣"],
  [/yeast|дріждж|starter|zakwas|закваск/, 199, "grocery", "🍞"],
  [/baking ?powder|розпушувач|baking ?soda|сода|soda|bicarbonate/, 89, "grocery", "🥄"],
  [/gelatin|желатин/, 399, "grocery", "🍮"],
  [/sugar|цукор|syrup|сироп/, 45, "grocery", "🍬"],
  [/chickpea|нут/, 89, "grocery", "🫘"],
  [/lentil|чечевиц|сочевиц/, 89, "grocery", "🫘"],
  [/bean|фасол|pea|горош|soybean/, 79, "grocery", "🫘"],
  [/tofu|тофу/, 169, "grocery", "🧈"],
  [/mushroom|гриб/, 119, "veg", "🍄"],
  [/potato|картопл|картоф/, 28, "veg", "🥔"],
  [/sweet ?potato|батат/, 69, "veg", "🍠"],
  [/onion|цибул|лук|shallot|шалот|leek|порей/, 29, "veg", "🧅"],
  [/garlic|часник/, 89, "veg", "🧄"],
  [/carrot|моркв/, 32, "veg", "🥕"],
  [/beet|буряк/, 30, "veg", "🫜"],
  [/cabbage|капуст|kale|кале|collard|бок ?choy|пак-чой/, 28, "veg", "🥬"],
  [/tomato|томат|помидор|tomatillo/, 79, "veg", "🍅"],
  [/cucumber|огірк/, 69, "veg", "🥒"],
  [/pepper|перец|chili|чилі|paprika|паприк|jalape|халапе/, 99, "veg", "🫑"],
  [/aubergine|баклаж|eggplant/, 69, "veg", "🍆"],
  [/zucchini|кабач|courgette/, 39, "veg", "🥒"],
  [/pumpkin|гарбуз|squash/, 29, "veg", "🎃"],
  [/broccoli|брокол/, 99, "veg", "🥦"],
  [/cauliflower|цвітн/, 69, "veg", "🥦"],
  [/spinach|шпинат/, 119, "veg", "🍃"],
  [/lettuce|салат|salad/, 99, "veg", "🥬"],
  [/mushroom|гриб/, 119, "veg", "🍄"],
  [/ginger|імбир|galangal|галангал/, 219, "veg", "🫚"],
  [/lemongrass|лемонграс/, 349, "veg", "🌿"],
  [/lime|лайм/, 89, "veg", "🍋"],
  [/lemon|лимон/, 69, "veg", "🍋"],
  [/orange|апельсин/, 59, "veg", "🍊"],
  [/banana|банан/, 39, "veg", "🍌"],
  [/apple|яблук/, 42, "veg", "🍎"],
  [/pear|груш/, 59, "veg", "🍐"],
  [/avocado|авокадо/, 299, "veg", "🥑"],
  [/grape|виноград/, 89, "veg", "🍇"],
  [/berry|ягод|cherry|вишн|черешн|strawberry|полуниц|смородин/, 189, "veg", "🍓"],
  [/pineapple|ананас/, 69, "veg", "🍍"],
  [/mango|манго/, 89, "veg", "🥭"],
  [/papaya|папай/, 79, "veg", "🍈"],
  [/pomegranate|гранат/, 99, "veg", "🍎"],
  [/melon|дин|кавун|watermelon/, 39, "veg", "🍉"],
  [/corn|кукурудз/, 39, "veg", "🌽"],
  [/radish|редис|daikon|дайкон|turnip|ріп/, 39, "veg", "🥕"],
  [/cassava|маніок|юкк|yam|ямс|taro|таро/, 69, "veg", "🥔"],
  [/okra|бамія/, 129, "veg", "🥒"],
  [/celery|селер/, 59, "veg", "🥬"],
  [/fennel|фенхел/, 69, "veg", "🌿"],
  [/asparagus|спарж/, 199, "veg", "🌿"],
  [/banana ?leaf|бананов/, 199, "veg", "🍃", true],
  [/pandan|пандан/, 299, "veg", "🌿"],
  [/kaffir|кафр/, 349, "veg", "🍋"],
  [/sprout|ростк/, 79, "veg", "🌱"],
  [/oil|олія|масло росл/, 99, "other", "🫒"],
  [/vinegar|оцет|уксус/, 45, "other", "🍶"],
  [/soy ?sauce|соєв/, 129, "other", "🍶"],
  [/fish ?sauce|рибн.*соус/, 199, "other", "🍶"],
  [/oyster ?sauce|устричн/, 249, "other", "🍶"],
  [/ketchup|кетчуп|tomato ?sauce|томатн.*соус/, 89, "other", "🥫"],
  [/tomato ?paste|томатн.*паст|tomatopaste/, 129, "other", "🥫"],
  [/mustard|гірчиц/, 129, "other", "🌭"],
  [/mayo|майонез/, 149, "other", "🥚"],
  [/tahini|тахін/, 399, "other", "🫓"],
  [/peanut ?butter|арахісов.*масл/, 349, "other", "🥜"],
  [/harissa|харіс/, 349, "other", "🌶️"],
  [/gochujang|кочхуджан/, 299, "other", "🌶️"],
  [/miso|місо/, 349, "other", "🍶"],
  [/worcestershire|вустер/, 249, "other", "🍶"],
  [/hot ?sauce|гостр.*соус|piri|peri|peri|zhug|adjika|аджик/, 199, "other", "🌶️"],
  [/stock|бульйон|broth|bouillon|gravy/, 49, "other", "🥣"],
  [/wine|вино/, 249, "other", "🍷"],
  [/beer|пиво/, 99, "other", "🍺"],
  [/mirin|мирин|sake|саке/, 399, "other", "🍶"],
  [/kirsch|marsala|марсала|aquavit|brandy|бренді/, 599, "other", "🥃"],
  [/spice|спец|seasoning|приправ|masala|масала|curry|каррі|cumin|кумін|зира|коріандр|corlander|turmeric|куркум|paprika|паприк|cinnamon|кориц|clove|гвоздик|nutmeg|мускат|cardamom|bay ?leaf|лавров|oregano|орегано|thyme|тим'ян|mint|м'ят|basil|базилік|rosemary|розмарин|tarragon|тархун|savory|сумах|sumac|fenugreek|пажитник|nigella|чорнушк|anise|аніс|star ?anise|бадьян|caraway|кмин|asafoetida|хінг|sichuan|сичуан|pepper|перец|chili|чилі|cayenne|кайєн|vanilla|ваніл/, 500, "spice", "🌿"],
  [/salt|сіль|соль/, 18, "spice", "🧂"],
  [/yeast|дріждж/, 199, "grocery", "🍞"],
  [/wood|woodchip|тріск/, 199, "other", "🪵"],
  [/casing|оболочк/, 249, "other", "🌭"],
  [/^water\b|вода|воду/, 0, "other", "💧"],
];

const FALLBACK = { price: 120, category: "other", emoji: "🍽️" };
const CAT_LABEL = { meat: "meat", fish: "meat", veg: "veg", grocery: "grocery", dairy: "dairy", other: "other", spice: "other" };

function ruleFor(ingredient) {
  const haystack = `${ingredient.id} ${ingredient.name.en}`.toLowerCase();
  const rule = RULES.find(([re]) => re.test(haystack));
  if (!rule) return FALLBACK;
  return { price: rule[1], category: CAT_LABEL[rule[2]] ?? "other", emoji: rule[3] };
}

function cleanName(value) {
  let name = value.replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
  if (name.length > 34) {
    const cut = name.split(/\s+(?:для|із|з|та|або|чи)\s+/i)[0];
    name = cut && cut.length > 2 ? cut : name.slice(0, 34);
  }
  return name;
}

// Localized product names come from the same dataset ingredient, so no
// translation service is needed; only the display formatting is cleaned up.
function cleanLocalizedName(value) {
  const name = (value ?? "").replace(/\s*\([^)]*\)\s*/g, " ").replace(/\s+/g, " ").trim();
  if (!name) return "";
  if (name.length > 48) return `${name.slice(0, 45).trimEnd()}…`;
  return name;
}

function shortSummary(value) {
  const summary = (value ?? "").replace(/\s+/g, " ").trim();
  if (summary.length <= 190) return summary;
  return `${summary.slice(0, 187).trimEnd()}…`;
}

const NAME_OVERRIDES = {
  lime: "Лайм",
  lemonzest: "Цедра лимона",
  orangezest: "Цедра апельсина",
  spring: "Зелена цибуля",
  springonion: "Зелена цибуля",
  leek: "Лук-порей",
  celery: "Селера (стебла)",
  celeriac: "Корінь селери",
  stock: "Бульйон",
  broth: "Бульйон",
  chickenstock: "Курячий бульйон",
  stockcube: "Бульйонний кубик",
  tamarind: "Тамаринд",
  yogurt: "Йогурт натуральний",
  yoghurt: "Йогурт натуральний",
  fishsauce: "Рибний соус",
  soy: "Соєвий соус",
  soysauce: "Соєвий соус",
  darksoy: "Темний соєвий соус",
  coriander: "Насіння коріандру",
  cumin: "Зіра",
  achiote: "Паста ачіоте",
  baharat: "Бахарат",
  garammasala: "Гарам масала",
  peanutbutter: "Арахісове масло",
  sesameoil: "Кунжутна олія",
  scotchbonnet: "Перець скотч-боннет",
  bananaleaf: "Бананове листя",
  fish: "Біла риба",
  ghee: "Топлене масло",
  cream: "Вершки 30%",
  sourcream: "Сметана",
  souredcream: "Сметана",
  butterfat: "Топлене масло",
  fat: "Смалець",
  lard: "Смалець",
  coconutmilk: "Кокосове молоко",
  springonions: "Зелена цибуля",
  tomatoes: "Томати",
  potatoes: "Картопля",
  onions: "Цибуля",
  eggs: "Яйця",
  egg: "Яйце",
  eggyolk: "Жовтки",
  yolks: "Жовтки",
  eggwhite: "Білки",
  whites: "Білки",
  garlic: "Часник",
  cheese: "Сир",
  milk: "Молоко",
  water: "Вода",
  icewater: "Крижана вода",
  mafana: "Листя мафана (крес-салат)",
  pepperflakes: "Пластівці чилі",
  biber: "Паста з солодкого перцю",
  dende: "Пальмова олія денде",
  nitersibbe: "Масло нітер кіббе",
  bagoong: "Паста з креветок багонг",
  massamanpaste: "Паста каррі масаман",
  merguez: "Ковбаски мергез",
  coldwater: "Крижана вода",
  salt: "Сіль",
  sugar: "Цукор",
  flour: "Борошно",
  rice: "Рис",
  butter: "Масло вершкове",
};

const TRANSLIT = [
  ["shch", "щ"], ["sch", "ш"], ["zh", "ж"], ["kh", "х"], ["ts", "ц"], ["ch", "ч"],
  ["sh", "ш"], ["yu", "ю"], ["ya", "я"], ["ye", "є"], ["yo", "йо"], ["zh", "ж"],
  ["a", "а"], ["b", "б"], ["c", "к"], ["d", "д"], ["e", "е"], ["f", "ф"], ["g", "г"],
  ["h", "г"], ["i", "і"], ["j", "дж"], ["k", "к"], ["l", "л"], ["m", "м"], ["n", "н"],
  ["o", "о"], ["p", "п"], ["q", "к"], ["r", "р"], ["s", "с"], ["t", "т"], ["u", "у"],
  ["v", "в"], ["w", "в"], ["x", "кс"], ["y", "и"], ["z", "з"],
];

function transliterate(value) {
  const lower = value.toLocaleLowerCase("en");
  let out = "";
  let index = 0;
  while (index < lower.length) {
    const two = lower.slice(index, index + 2);
    const three = lower.slice(index, index + 3);
    const threeHit = TRANSLIT.find(([latin]) => latin.length === 3 && latin === three);
    const twoHit = TRANSLIT.find(([latin]) => latin.length === 2 && latin === two);
    if (threeHit) { out += threeHit[1]; index += 3; continue; }
    if (twoHit) { out += twoHit[1]; index += 2; continue; }
    const one = TRANSLIT.find(([latin]) => latin.length === 1 && latin === lower[index]);
    out += one ? one[1] : lower[index];
    index += 1;
  }
  out = out.charAt(0).toLocaleUpperCase("uk-UA") + out.slice(1);
  return out.replace(/\s+/g, " ").trim();
}

function ukName(value) {
  const name = (value ?? "").trim();
  if (!name) return name;
  const letters = name.replace(/[^a-zа-яіїєґ]/gi, "");
  const latin = (name.match(/[a-z]/gi) ?? []).length;
  if (letters.length > 0 && latin / letters.length > 0.5) return transliterate(name);
  return name;
}

const UNIT_OVERRIDES = { sesameoil: "l", palmoil: "l", fishsauce: "l", oystersauce: "l", soy: "l", soysauce: "l", darksoy: "l", stock: "l", broth: "l", chickenstock: "l" };

// Several dataset ids describe the same shopping item; fold them together so
// the shopping list has one line per product.
const AUTO_ALIAS = {
  springonion: "spring",
  yoghurt: "yogurt",
  greenchili: "chili",
  chillies: "chili",
  chilli: "chili",
  sweetpepper: "peppers",
  redpepper: "peppers",
  greenpepper: "peppers",
  broth: "stock",
  chickenstock: "stock",
  currypowder: "curry",
  bay: "bayleaf",
  clove: "cloves",
  chilliflakes: "chiliflakes",
  mustardseeds: "mustard",
};

const PIECE_GRAMS = {
  veg: 120, grocery: 400, dairy: 200, meat: 150, fish: 150, other: 150, spice: 5,
};

const PIECES_BY_PRODUCT = { eggs: 50, avocado: 200, bread: 400 };

// Spices and dried herbs are always sold by weight, even when a recipe counts
// cinnamon sticks or bay leaves by the piece.
const FORCE_KG = /cinnamon|cardamom|bayleaf|bay|clove|nutmeg|vanilla|saffron|cumin|turmeric|coriander|oregano|thyme|mint|basil|rosemary|tarragon|sumac|fenugreek|nigella|anise|staranise|caraway|mustard|curry|masala|baharat|hawaij|khmeli|sevenspice|bizar|ajwain|asafoetida|berbere|cayenne|chili|chilli|paprik|pepper|peppercorn|timur|кориц|кардамон|лавров|гвоздик|мускат|ваніл|шафран|кумін|куркум|коріандр|орегано|чебрец|м'ят|базилік|розмарин|тархун|сумах|пажитник|чорнушк|аніс|кмин|гірчиц|каррі|масала|паприк|перец/i;

function ingredientStats(ingredients) {
  const stats = new Map();
  for (const item of ingredients) {
    if (!stats.has(item.id)) {
      stats.set(item.id, { id: item.id, name: item.name, units: {}, count: 0 });
    }
    const entry = stats.get(item.id);
    entry.units[item.unit] = (entry.units[item.unit] ?? 0) + 1;
    entry.count += 1;
  }
  return stats;
}

const allIngredients = data.recipes.flatMap((recipe) => recipe.ingredients);
const stats = ingredientStats(allIngredients);

const UNIT_FACTORS = { g: 1, kg: 1000, ml: 1, l: 1000, piece: 1 };
const SPOON_GRAMS = { tsp: 5, tbsp: 15, clove: 4, pinch: 0.5, sprig: 3, bunch: 30, slice: 15, can: 400, packet: 10, cup: 200, handful: 30, toTaste: 2 };

function autoUnit(entry) {
  if (FORCE_KG.test(`${entry.id} ${entry.name.en}`)) return "kg";
  const units = entry.units;
  const piece = units.piece ?? 0;
  const ml = (units.ml ?? 0) + (units.l ?? 0);
  const total = Object.values(units).reduce((a, b) => a + b, 0);
  if (piece >= total * 0.5 && piece > 0) return "pcs";
  if (ml >= total * 0.5 && ml > 0) return "l";
  return "kg";
}

const products = new Map();
const productTargets = new Map();
const ingredientToProduct = new Map();
// Plain water comes from the tap; everything else is bought.
const FREE_WATER = new Set(["water", "icewater", "coldwater", "hotwater", "boilingwater", "warmwater"]);

for (const raw of stats.values()) {
  const key = AUTO_ALIAS[raw.id] ?? raw.id;
  const entry = key === raw.id ? raw : { ...raw, id: key };
  if (ingredientToProduct.has(raw.id)) continue;
  const existingId = MAP[key];
  if (existingId) {
    ingredientToProduct.set(raw.id, {
      productId: existingId,
      target: productTargets.get(existingId) ?? EXISTING[existingId],
      pieceGrams: PIECES_BY_PRODUCT[existingId],
    });
    continue;
  }
  const rule = ruleFor(raw);
  const unit = UNIT_OVERRIDES[key] ?? autoUnit(entry);
  const productId = `u-${key.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
  const name = NAME_OVERRIDES[key] ?? cleanName(ukName(trEn(raw.name.en) || tr(raw.name.ru) || raw.name.en));
  const displayName = name.charAt(0).toLocaleUpperCase("uk-UA") + name.slice(1);
  const enName = cleanLocalizedName(raw.name.en);
  const ruName = cleanLocalizedName(raw.name.ru);
  const nameI18n = {
    ...(enName ? { en: enName } : {}),
    ...(ruName ? { ru: ruName } : {}),
  };
  const existingByName = [...products.values()].find(
    (product) => product.name.toLocaleLowerCase("uk-UA") === displayName.toLocaleLowerCase("uk-UA"),
  );
  if (existingByName) {
    if (enName || ruName) {
      existingByName.nameI18n = {
        en: (existingByName.nameI18n?.en ?? enName) || undefined,
        ru: (existingByName.nameI18n?.ru ?? ruName) || undefined,
      };
      if (!existingByName.nameI18n.en) delete existingByName.nameI18n.en;
      if (!existingByName.nameI18n.ru) delete existingByName.nameI18n.ru;
    }
    ingredientToProduct.set(raw.id, {
      productId: existingByName.id,
      target: existingByName,
      pieceGrams: PIECE_GRAMS[rule.category] ?? 100,
    });
    continue;
  }
  if (!products.has(productId)) {
    const product = {
      id: productId,
      name: displayName,
      ...(Object.keys(nameI18n).length > 0 ? { nameI18n } : {}),
      emoji: rule.emoji,
      category: rule.category,
      unit,
      price: Math.round(rule.price * (unit === "pcs" ? (PIECE_GRAMS[rule.category] ?? 100) / 1000 : 1) * 100) / 100,
      ...(FREE_WATER.has(key) ? { pantry: true, price: 0 } : {}),
    };
    products.set(productId, product);
    productTargets.set(productId, product);
  }
  ingredientToProduct.set(raw.id, {
    productId,
    target: products.get(productId),
    pieceGrams: PIECE_GRAMS[rule.category] ?? 100,
  });
}

function amountPerPortion(item, target) {
  const base = Math.max(item.baseServings || 1, 1);
  if (item.unit === "toTaste" || item.quantity == null) {
    return target.unit === "pcs" ? 0.25 : 2;
  }
  let raw;
  if (item.unit === "piece") raw = item.quantity ?? 1;
  else if (UNIT_FACTORS[item.unit] != null) raw = (item.quantity ?? 0) * UNIT_FACTORS[item.unit];
  else raw = (item.quantity ?? 0) * (SPOON_GRAMS[item.unit] ?? 5);

  let unit = target.unit;
  let result;
  if (unit === "pcs") {
    const perPiece = item.pieceGrams ?? 100;
    result = item.unit === "piece" || item.unit === "pcs" ? item.quantity ?? 1 : raw / perPiece;
  } else if (unit === "l") {
    result = item.unit === "ml" || item.unit === "l" ? raw : item.unit === "piece" ? (item.quantity ?? 1) * 200 : raw;
  } else {
    result = item.unit === "piece" ? (item.quantity ?? 1) * (item.pieceGrams ?? 100) : raw;
  }
  return Math.max(0, Math.round((result / base) * 1000) / 1000);
}

function detectEquipment(steps, cookMinutes) {
  const text = steps.join(" ").toLowerCase();
  const equipment = [];
  if (/духов|запік|запеч|гратін|духівк/.test(text)) equipment.push("oven");
  if (/мікрохвиль/.test(text)) equipment.push("microwave");
  if (/мультивар/.test(text)) equipment.push("multicoocker");
  if (/блендер/.test(text)) equipment.push("blender");
  if (/пароварк|на пару/.test(text)) equipment.push("steamer");
  if (/аерогрил/.test(text)) equipment.push("airfryer");
  if (/грил/.test(text)) equipment.push("grill_pan");
  if (equipment.length === 0 && cookMinutes > 0) equipment.push("stove");
  return equipment;
}

const MEAL_BY_CATEGORY = {
  breakfast: "breakfast",
  soup: "lunch",
  salad: "lunch",
  main: null,
  side: "dinner",
  snack: null,
  bread: null,
  dessert: "dinner",
  sauce: "dinner",
  drink: "breakfast",
};

const CATEGORY_LABEL = {
  breakfast: "breakfast", lunch: "lunch", dinner: "dinner", dessert: "dessert",
  snack: "snack", soup: "soup", salad: "salad", bread: "bread", drink: "drink",
  sauce: "sauce", side: "side", main: "main",
};

function hash(value) {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) h = (h * 31 + value.charCodeAt(i)) >>> 0;
  return h;
}

const EMOJI_BY_CATEGORY = {
  breakfast: "🍳", lunch: "🍲", dinner: "🍽️", dessert: "🍰", snack: "🥪",
  soup: "🥣", salad: "🥗", bread: "🍞", drink: "🥤", sauce: "🥫", side: "🥔", main: "🍲",
};

// ISO codes from the dataset, in Ukrainian.
const COUNTRY_NAMES = {
  IT: "Італія", FR: "Франція", JP: "Японія", IN: "Індія", ES: "Іспанія",
  MX: "Мексика", GR: "Греція", TR: "Туреччина", CN: "Китай", DE: "Німеччина",
  RU: "Росія", TH: "Таїланд", GE: "Грузія", VN: "В’єтнам", PE: "Перу",
  KR: "Південна Корея", PL: "Польща", IL: "Ізраїль", BR: "Бразилія", MA: "Марокко",
  HU: "Угорщина", GB: "Велика Британія", AT: "Австрія", PT: "Португалія",
  AR: "Аргентина", ID: "Індонезія", PH: "Філіппіни", UA: "Україна", CZ: "Чехія",
  SE: "Швеція", EG: "Єгипет", LB: "Ліван", IR: "Іран", UZ: "Узбекистан",
  US: "США", PK: "Пакистан", MY: "Малайзія", NL: "Нідерланди", ET: "Ефіопія",
  CU: "Куба", JM: "Ямайка", NG: "Нігерія", CO: "Колумбія", NP: "Непал",
  LK: "Шрі-Ланка", RS: "Сербія", DK: "Данія", RO: "Румунія", BG: "Болгарія",
  FI: "Фінляндія", IE: "Ірландія", HR: "Хорватія", NO: "Норвегія", BE: "Бельгія",
  CH: "Швейцарія", AM: "Вірменія", AZ: "Азербайджан", KZ: "Казахстан",
  SK: "Словаччина", CL: "Чилі", VE: "Венесуела", BO: "Болівія", EC: "Еквадор",
  IQ: "Ірак", JO: "Йорданія", TN: "Туніс", DZ: "Алжир", LT: "Литва", LV: "Латвія",
  EE: "Естонія", BY: "Білорусь", MM: "М’янма", KH: "Камбоджа", SG: "Сінгапур",
  TW: "Тайвань", KE: "Кенія", ZA: "ПАР", IS: "Ісландія", SI: "Словенія",
  BA: "Боснія і Герцеговина", MK: "Північна Македонія", AU: "Австралія",
  NZ: "Нова Зеландія", CA: "Канада", CR: "Коста-Рика", MN: "Монголія",
  KG: "Киргизстан", TJ: "Таджикистан", AF: "Афганістан", SY: "Сирія", OM: "Оман",
  SD: "Судан", TZ: "Танзанія", CY: "Кіпр", MT: "Мальта", UY: "Уругвай",
  GT: "Гватемала", DO: "Домініканська Республіка", TT: "Тринідад і Тобаго",
  AL: "Албанія", MD: "Молдова", YE: "Ємен", KW: "Кувейт", CM: "Камерун",
  HN: "Гондурас", NI: "Нікарагуа", PA: "Панама", PY: "Парагвай", GH: "Гана",
  SN: "Сенегал", BD: "Бангладеш", LA: "Лаос", LU: "Люксембург", TM: "Туркменістан",
  SA: "Саудівська Аравія", AE: "ОАЕ", CI: "Кот-д’Івуар", MZ: "Мозамбік",
  MG: "Мадагаскар", XK: "Косово", ME: "Чорногорія", BT: "Бутан", MV: "Мальдіви",
  UG: "Уганда", ZW: "Зімбабве", CD: "ДР Конго", ML: "Малі",
};

// Dishes the dataset files under a neighbouring country's cuisine, though they
// are cooked and known as Ukrainian.
const COUNTRY_BY_SLUG = {
  borscht: "UA",
  syrniki: "UA",
};

// Dish names where the machine translation is wrong or awkward; the rest comes
// from the Russian editorial names, which keep the established spelling.
const NAME_BY_SLUG = {
  "spaghetti-carbonara": "Спагеті карбонара",
  "risotto-alla-milanese": "Різотто по-міланськи",
  "dal-tadka": "Дал тадка",
  "mapo-tofu": "Мапо тофу",
  "pierogi-ruskie": "П’єроги з картоплею та сиром",
  "kanelbullar": "Булочки з корицею",
  "spas": "Спас",
  "doro-wat": "Доро вот",
  "misir-wat": "Місір вот",
  "pol-sambol": "Пол самбол",
  "shoyu-ramen": "Сьою рамен",
  "bibimbap": "Бібімбап",
  "kimchi-jjigae": "Кімчі-чиге",
  "feijoada": "Фейжоада",
  "poutine": "Картопля фрі з сирним соусом",
  "omani-mishkak": "Мішкак по-оманськи",
  "dograma": "Дограма",
  "vori-vori": "Ворі-ворі",
  "kolduny": "Колдуни",
  "kholodnik": "Холодник",
  "zemiakove-placky": "Картопляні оладки",
  "lampuki-pie": "Мальтійський пиріг з рибою",
  "ohn-no-khao-swe": "Он но кхао све",
  "leche-flan": "Флан",
  "rolex-uganda": "Ролекс (рол з яйцем)",
  "shakshuka-tunisienne": "Туніська шакшука",
  "chebakia": "Чебакія",
  "ackee-and-saltfish": "Акі з соленою рибою",
  "sauerbraten": "Зауербратен",
  "horiatiki-salata": "Салат хоріатики",
  "tortilla-espanola": "Іспанська тортилья",
};

const recipes = [];
const BREAKFAST_HINTS = /млинц|оладк|сирник|круасан|булоч|бейгл|тост|каш|вівсян|йогурт|пиріг|пиріжк|пончик|драник|омлет|яєчн|бутерброд|пампуш|панкейк|хачапур|оладі|запіканк/i;
for (const recipe of data.recipes) {
  const steps = recipe.steps.map((step) => tr(step.text.ru)).filter((step) => step.length > 1);
  if (steps.length === 0) continue;
  const name = NAME_BY_SLUG[recipe.slug] ?? ukName(tr(recipe.name.ru) || trEn(recipe.name.en));
  const englishName = recipe.name.en.toLowerCase();
  let meal = MEAL_BY_CATEGORY[recipe.category];
  if (meal === undefined) continue;
  if (meal === null) {
    if (recipe.category === "main") meal = hash(recipe.slug) % 2 === 0 ? "lunch" : "dinner";
    else if (recipe.category === "snack") {
      const sweet = /(sweet|chocolate|fruit|berry|cake|cookie|dessert|honey|banana|apple|pancake|porridge|yogurt|milk|cheese)/.test(englishName);
      meal = sweet ? "breakfast" : "lunch";
    } else if (recipe.category === "bread") {
      meal = /(sweet|cake|bun|croissant|bagel|toast|pancake)/.test(englishName) ? "breakfast" : "dinner";
    } else meal = "dinner";
  }
  if ((recipe.category === "snack" || recipe.category === "bread") && BREAKFAST_HINTS.test(name)) {
    meal = "breakfast";
  }

  const commonShare = recipe.ingredients.filter((i) => (stats.get(i.id)?.count ?? 0) >= 3).length / Math.max(recipe.ingredients.length, 1);
  const plannable =
    !["dessert", "drink", "sauce"].includes(recipe.category) &&
    recipe.difficulty !== "hard" &&
    commonShare >= 0.7;

  const ingredients = [];
  const allergens = new Set();
  for (const item of recipe.ingredients) {
    const mapping = ingredientToProduct.get(item.id);
    if (!mapping) continue;
    const target = mapping.target;
    if (!target) continue;
    const amount = amountPerPortion({ ...item, baseServings: recipe.baseServings, pieceGrams: mapping.pieceGrams }, target);
    if (amount <= 0) continue;
    if (ingredients.some((x) => x.productId === mapping.productId)) {
      const found = ingredients.find((x) => x.productId === mapping.productId);
      found.grams = Math.round((found.grams + amount) * 1000) / 1000;
    } else {
      ingredients.push({ productId: mapping.productId, grams: amount });
    }
    for (const allergen of target.allergens ?? []) allergens.add(allergen);
  }
  if (ingredients.length === 0) continue;

  const pricePerServing = ingredients.reduce((sum, ing) => {
    const product = productTargets.get(ing.productId) ?? EXISTING[ing.productId];
    if (!product) return sum;
    return sum + (product.unit === "pcs" ? Math.ceil(ing.grams) * product.price : (ing.grams / 1000) * product.price);
  }, 0);

  const summary = trEn(recipe.summary.en) || tr(recipe.summary.ru);
  const description = shortSummary(summary);
  const time = Math.max(5, (recipe.prepMinutes ?? 0) + (recipe.cookMinutes ?? 0));
  const stepsRu = recipe.steps.map((step) => (step.text.ru ?? "").trim()).filter((step) => step.length > 1);
  const stepsEn = recipe.steps.map((step) => (step.text.en ?? "").trim()).filter((step) => step.length > 1);
  const i18n = {
    ...(recipe.name.en && recipe.summary.en && stepsEn.length > 0
      ? { en: { name: recipe.name.en, description: shortSummary(recipe.summary.en), steps: stepsEn.slice(0, 10) } }
      : {}),
    ...(recipe.name.ru && recipe.summary.ru && stepsRu.length > 0
      ? { ru: { name: recipe.name.ru, description: shortSummary(recipe.summary.ru), steps: stepsRu.slice(0, 10) } }
      : {}),
  };
  const countryCode = COUNTRY_BY_SLUG[recipe.slug] ?? recipe.country;

  recipes.push({
    id: `u-${recipe.slug}`,
    name,
    ...(Object.keys(i18n).length > 0 ? { i18n } : {}),
    meal,
    time,
    emoji: EMOJI_BY_CATEGORY[recipe.category] ?? "🍽️",
    description,
    equipment: detectEquipment(steps, recipe.cookMinutes ?? 0),
    allergens: [...allergens],
    nutrition: {
      kcal: Math.round(recipe.nutritionPerServing?.calories ?? 0),
      protein: Math.round(recipe.nutritionPerServing?.protein ?? 0),
      fat: Math.round(recipe.nutritionPerServing?.fat ?? 0),
      carbs: Math.round(recipe.nutritionPerServing?.carbs ?? 0),
    },
    ingredients,
    steps: steps.slice(0, 10),
    category: CATEGORY_LABEL[recipe.category] ?? "main",
    country: COUNTRY_NAMES[countryCode] ?? recipe.country,
    countryCode,
    plannable,
    servings: recipe.baseServings,
    difficulty: recipe.difficulty,
    diets: recipe.diets,
    image: hasPhoto(recipe.slug) ? `/recipes/${recipe.slug}.webp` : undefined,
    photoAuthor: recipe.photo?.author || extraPhotos[recipe.slug]?.author || undefined,
    photoLicense: recipe.photo?.license || extraPhotos[recipe.slug]?.license || undefined,
    pricePerServing,
  });
}

// Data-driven cheap/premium flags.
const plannablePrices = recipes.filter((r) => r.plannable).map((r) => r.pricePerServing).sort((a, b) => a - b);
const p35 = plannablePrices[Math.floor(plannablePrices.length * 0.35)] ?? 40;
const p85 = plannablePrices[Math.floor(plannablePrices.length * 0.85)] ?? 120;
for (const recipe of recipes) {
  recipe.cheap = recipe.pricePerServing <= p35;
  recipe.premium = recipe.pricePerServing >= p85;
}

const productList = [...products.values()].sort((a, b) => a.name.localeCompare(b.name, "uk"));
const ids = new Set(recipes.map((r) => r.id));
if (ids.size !== recipes.length) console.warn("duplicate recipe ids!", recipes.length - ids.size);

const lines = [];
lines.push(`// AUTO-GENERATED by scripts/build-catalog.mjs — do not edit by hand.`);
lines.push(`// Recipes: UniTools World Recipes (https://theunitools.com/en/data), CC BY-SA 4.0.`);
lines.push(`// Ingredient names, prices and Ukrainian text are local adaptations.`);
lines.push(`import type { Product, Recipe } from "./types";`);
lines.push("");
lines.push(`export const CATALOG_PRODUCTS: Product[] = ${JSON.stringify(
  productList.map(({ id, name, nameI18n, emoji, category, unit, price, pantry }) => ({
    id, name, ...(nameI18n ? { nameI18n } : {}), emoji, category, unit, price, ...(pantry ? { pantry: true } : {}),
  })),
  null, 0,
)};`);
lines.push("");
lines.push(`export const CATALOG_RECIPES: Recipe[] = ${JSON.stringify(
  recipes.map(({ pricePerServing, ...rest }) => rest), null, 0,
)};`);
lines.push("");
lines.push(`export const CATALOG_SOURCE = "UniTools — theunitools.com (CC BY-SA 4.0)";`);
lines.push("");
fs.writeFileSync(path.join(root, "lib/catalog.ts"), lines.join("\n"));
console.log(`recipes ${recipes.length} (plannable ${recipes.filter((r) => r.plannable).length}), products ${productList.length}`);
const byMeal = {};
const byCat = {};
for (const recipe of recipes) {
  byMeal[recipe.meal] = byMeal[recipe.meal] ?? [0, 0];
  byMeal[recipe.meal][0] += 1;
  if (recipe.plannable) byMeal[recipe.meal][1] += 1;
  byCat[recipe.category] = (byCat[recipe.category] ?? 0) + 1;
}
console.log("meals all/plannable", byMeal, "categories", byCat);
console.log("photos", recipes.filter((r) => r.image).length);
console.log("price percentiles", Math.round(p35), Math.round(p85));
