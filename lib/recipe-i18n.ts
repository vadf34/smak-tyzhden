import type { RecipeText } from "./types";

/**
 * English and Russian text for the 35 hand-written recipes. Imported recipes
 * carry their translations inside lib/catalog.ts instead.
 */
export const AUTHORED_RECIPE_I18N: Record<string, { en: RecipeText; ru: RecipeText }> = {
  oat_banana: {
    en: {
      name: "Oatmeal with banana and walnuts",
      description: "Warm milk oatmeal with banana, walnuts and honey.",
      steps: [
        "Pour the milk into a saucepan and bring to a boil.",
        "Add the oats and simmer for 4 minutes, stirring.",
        "Slice the banana and add it with the walnuts and honey.",
        "Serve warm.",
      ],
    },
    ru: {
      name: "Овсянка с бананом и орехами",
      description: "Тёплая овсянка на молоке с бананом, орехами и мёдом.",
      steps: [
        "Налейте молоко в кастрюлю и доведите до кипения.",
        "Добавьте овсянку, варите 4 минуты, помешивая.",
        "Нарежьте банан, добавьте орехи и мёд.",
        "Подавайте тёплой.",
      ],
    },
  },
  omelette: {
    en: {
      name: "Omelette with cheese and herbs",
      description: "Fluffy omelette with hard cheese and fresh herbs.",
      steps: [
        "Whisk the eggs with the milk.",
        "Grate the cheese and chop the herbs.",
        "Cook the omelette in butter for 5–6 minutes.",
        "Sprinkle with cheese and herbs, fold in half.",
      ],
    },
    ru: {
      name: "Омлет с сыром и зеленью",
      description: "Пышный омлет с твёрдым сыром и свежей зеленью.",
      steps: [
        "Взбейте яйца с молоком.",
        "Натрите сыр, измельчите зелень.",
        "Жарьте омлет на масле 5–6 минут.",
        "Посыпьте сыром и зеленью, сложите пополам.",
      ],
    },
  },
  syrnyky: {
    en: {
      name: "Syrnyky with sour cream",
      description: "Classic Ukrainian cottage-cheese pancakes.",
      steps: [
        "Mash the cottage cheese with the egg and sugar.",
        "Add the flour and shape the syrnyky.",
        "Fry in oil until golden.",
        "Serve with sour cream.",
      ],
    },
    ru: {
      name: "Сырники со сметаной",
      description: "Классические сырники из творога.",
      steps: [
        "Разотрите творог с яйцом и сахаром.",
        "Добавьте муку, сформируйте сырники.",
        "Жарьте на масле до золотистой корочки.",
        "Подавайте со сметаной.",
      ],
    },
  },
  buckwheat_egg: {
    en: {
      name: "Buckwheat with egg and vegetables",
      description: "Hearty buckwheat with a boiled egg and vegetables.",
      steps: [
        "Boil the buckwheat.",
        "Boil the egg for 8 minutes.",
        "Sauté the onion with the carrot.",
        "Combine everything together.",
      ],
    },
    ru: {
      name: "Гречка с яйцом и овощами",
      description: "Питательная гречка с варёным яйцом и овощами.",
      steps: [
        "Отварите гречку.",
        "Варите яйцо 8 минут.",
        "Обжарьте лук с морковью.",
        "Соедините всё вместе.",
      ],
    },
  },
  yogurt_berries: {
    en: {
      name: "Yogurt with apple and sesame",
      description: "A quick breakfast of yogurt, apple and seeds.",
      steps: [
        "Dice the apple.",
        "Mix the yogurt with the apple.",
        "Add the honey and sesame.",
        "Blend for a creamy texture if you like.",
      ],
    },
    ru: {
      name: "Йогурт с яблоком и кунжутом",
      description: "Быстрый завтрак из йогурта, яблока и семян.",
      steps: [
        "Нарежьте яблоко кубиками.",
        "Смешайте йогурт с яблоком.",
        "Добавьте мёд и кунжут.",
        "Можно взбить блендером до кремовой текстуры.",
      ],
    },
  },
  tofu_scramble: {
    en: {
      name: "Tofu scramble with spinach",
      description: "A protein-rich scramble with tofu and spinach.",
      steps: [
        "Grate the tofu.",
        "Fry the tofu with the egg in oil.",
        "Add the spinach and cook for 2 minutes.",
        "Season with soy sauce.",
      ],
    },
    ru: {
      name: "Тофу-яичница со шпинатом",
      description: "Белковая яичница с тофу и шпинатом.",
      steps: [
        "Натрите тофу на тёрке.",
        "Жарьте тофу с яйцом на масле.",
        "Добавьте шпинат, тушите 2 минуты.",
        "Заправьте соевым соусом.",
      ],
    },
  },
  pancakes: {
    en: {
      name: "Kefir pancakes",
      description: "Tender kefir pancakes with honey.",
      steps: [
        "Mix the kefir, egg, sugar and flour.",
        "Let the batter rest for 10 minutes.",
        "Fry the pancakes in oil.",
        "Serve with honey.",
      ],
    },
    ru: {
      name: "Блины на кефире",
      description: "Нежные блины на кефире с мёдом.",
      steps: [
        "Смешайте кефир, яйцо, сахар и муку.",
        "Дайте тесту постоять 10 минут.",
        "Жарьте блины на масле.",
        "Подавайте с мёдом.",
      ],
    },
  },
  avocado_toast: {
    en: {
      name: "Avocado toast with egg",
      description: "Crisp toast with avocado, egg and lemon.",
      steps: [
        "Toast the bread in a dry pan.",
        "Mash the avocado with lemon and salt.",
        "Boil the egg for 7 minutes.",
        "Top the toast with avocado and egg.",
      ],
    },
    ru: {
      name: "Тост с авокадо и яйцом",
      description: "Хрустящий тост с авокадо, яйцом и лимоном.",
      steps: [
        "Подсушите хлеб на сухой сковороде.",
        "Разомните авокадо с лимоном и солью.",
        "Варите яйцо 7 минут.",
        "Выложите авокадо и яйцо на тост.",
      ],
    },
  },
  microwave_oats: {
    en: {
      name: "Microwave oatmeal",
      description: "The fastest breakfast, no saucepan needed.",
      steps: [
        "Mix the oats and milk in a bowl.",
        "Microwave on high for 2 minutes.",
        "Add the banana and honey.",
        "Stir and serve.",
      ],
    },
    ru: {
      name: "Овсянка в микроволновке",
      description: "Самый быстрый завтрак без кастрюли.",
      steps: [
        "Смешайте овсянку с молоком в миске.",
        "Грейте 2 минуты на максимуме.",
        "Добавьте банан и мёд.",
        "Перемешайте и подавайте.",
      ],
    },
  },
  borscht: {
    en: {
      name: "Borscht with chicken fillet",
      description: "Rich borscht with chicken, beetroot and sour cream.",
      steps: [
        "Simmer the chicken fillet for 25 minutes, then remove and slice it.",
        "Grate the beetroot and carrot, then fry with the onion.",
        "Add the tomatoes and return the meat to the broth.",
        "Ten minutes before the end add the cabbage and potatoes.",
        "Serve with sour cream and herbs.",
      ],
    },
    ru: {
      name: "Борщ с куриным филе",
      description: "Наваристый борщ с курицей, свёклой и сметаной.",
      steps: [
        "Варите куриное филе 25 минут, достаньте и нарежьте.",
        "Натрите свёклу и морковь, обжарьте с луком.",
        "Добавьте томаты, верните мясо в бульон.",
        "За 10 минут до готовности добавьте капусту и картофель.",
        "Подавайте со сметаной и зеленью.",
      ],
    },
  },
  chicken_buckwheat: {
    en: {
      name: "Chicken fillet with buckwheat",
      description: "Juicy fillet with buckwheat and vegetables.",
      steps: [
        "Boil the buckwheat.",
        "Slice the fillet into strips and fry in oil.",
        "Add the onion and carrot, simmer for 6 minutes.",
        "Serve with the buckwheat.",
      ],
    },
    ru: {
      name: "Куриное филе с гречкой",
      description: "Сочное филе с гречкой и овощами.",
      steps: [
        "Отварите гречку.",
        "Нарежьте филе полосками, жарьте на масле.",
        "Добавьте лук и морковь, тушите 6 минут.",
        "Подавайте с гречкой.",
      ],
    },
  },
  salmon_rice: {
    en: {
      name: "Salmon with rice and broccoli",
      description: "Baked salmon with rice and broccoli.",
      steps: [
        "Preheat the oven to 200°C.",
        "Boil the rice and broccoli.",
        "Brush the fish with oil and bake for 15 minutes.",
        "Finish with lemon before serving.",
      ],
    },
    ru: {
      name: "Лосось с рисом и брокколи",
      description: "Запечённый лосось с рисом и брокколи.",
      steps: [
        "Разогрейте духовку до 200°C.",
        "Отварите рис и брокколи.",
        "Смажьте рыбу маслом, запекайте 15 минут.",
        "Сбрызните лимоном перед подачей.",
      ],
    },
  },
  pasta_tomato: {
    en: {
      name: "Pasta with tomatoes and cheese",
      description: "Simple pasta with tomato sauce and cheese.",
      steps: [
        "Cook the pasta until al dente.",
        "Fry the garlic in oil, add the tomatoes.",
        "Simmer the sauce for 5 minutes.",
        "Toss with the pasta and sprinkle with cheese.",
      ],
    },
    ru: {
      name: "Паста с томатами и сыром",
      description: "Простая паста с томатным соусом и сыром.",
      steps: [
        "Отварите пасту до состояния al dente.",
        "Обжарьте чеснок на масле, добавьте томаты.",
        "Тушите соус 5 минут.",
        "Смешайте с пастой, посыпьте сыром.",
      ],
    },
  },
  lentil_soup: {
    en: {
      name: "Lentil soup with vegetables",
      description: "Hearty lentil soup from the multicooker.",
      steps: [
        "Put all the ingredients into the multicooker.",
        "Add water and start the soup mode.",
        "Cook for 30 minutes.",
        "Serve with herbs.",
      ],
    },
    ru: {
      name: "Чечевичный суп с овощами",
      description: "Питательный суп из чечевицы в мультиварке.",
      steps: [
        "Загрузите все ингредиенты в мультиварку.",
        "Добавьте воду и запустите режим «Суп».",
        "Готовьте 30 минут.",
        "Подавайте с зеленью.",
      ],
    },
  },
  turkey_millet: {
    en: {
      name: "Turkey with millet",
      description: "Tender turkey with millet and zucchini.",
      steps: [
        "Boil the millet.",
        "Dice the turkey and fry it.",
        "Add the onion and zucchini, simmer.",
        "Serve with the millet.",
      ],
    },
    ru: {
      name: "Индейка с пшеном",
      description: "Нежная индейка с пшеном и кабачком.",
      steps: [
        "Отварите пшено.",
        "Нарежьте индейку кубиками, жарьте.",
        "Добавьте лук и кабачок, тушите.",
        "Подавайте с пшеном.",
      ],
    },
  },
  cod_potatoes: {
    en: {
      name: "Cod with potatoes",
      description: "Baked cod with potatoes and herbs.",
      steps: [
        "Slice the potatoes into rounds.",
        "Lay the fish on top of the potatoes.",
        "Brush with oil and bake for 25 minutes at 190°C.",
        "Drizzle with lemon.",
      ],
    },
    ru: {
      name: "Треска с картофелем",
      description: "Запечённая треска с картофелем и зеленью.",
      steps: [
        "Нарежьте картофель кружочками.",
        "Выложите рыбу поверх картофеля.",
        "Смажьте маслом, запекайте 25 минут при 190°C.",
        "Полейте лимоном.",
      ],
    },
  },
  chickpea_salad: {
    en: {
      name: "Chickpea and vegetable salad",
      description: "Hearty salad with chickpeas, cucumber and tomato.",
      steps: [
        "Boil the chickpeas or use canned ones.",
        "Chop the vegetables.",
        "Mix all the ingredients.",
        "Dress with oil and lemon.",
      ],
    },
    ru: {
      name: "Салат с нутом и овощами",
      description: "Питательный салат с нутом, огурцами и томатами.",
      steps: [
        "Отварите нут или используйте консервированный.",
        "Нарежьте овощи.",
        "Смешайте все ингредиенты.",
        "Заправьте маслом и лимоном.",
      ],
    },
  },
  beef_barley: {
    en: {
      name: "Beef with pearl barley",
      description: "Hearty beef and pearl barley stew.",
      steps: [
        "Dice the meat.",
        "Fry it with the onion in oil.",
        "Add the barley, carrot, mushrooms and water.",
        "Cook in the multicooker for 40 minutes.",
      ],
    },
    ru: {
      name: "Говядина с перловкой",
      description: "Питательное рагу из говядины и перловки.",
      steps: [
        "Нарежьте мясо кубиками.",
        "Обжарьте с луком на масле.",
        "Добавьте перловку, морковь, грибы и воду.",
        "Готовьте в мультиварке 40 минут.",
      ],
    },
  },
  chicken_steam: {
    en: {
      name: "Steamed chicken with vegetables",
      description: "Light chicken with steamed broccoli and potatoes.",
      steps: [
        "Chop the vegetables.",
        "Put the chicken and vegetables into the steamer.",
        "Cook for 25 minutes.",
        "Drizzle with oil before serving.",
      ],
    },
    ru: {
      name: "Паровая курица с овощами",
      description: "Диетическая курица с брокколи и картофелем на пару.",
      steps: [
        "Нарежьте овощи.",
        "Выложите курицу и овощи в пароварку.",
        "Готовьте 25 минут.",
        "Сбрызните маслом перед подачей.",
      ],
    },
  },
  tuna_salad: {
    en: {
      name: "Tuna and egg salad",
      description: "A quick protein-rich tuna salad.",
      steps: [
        "Boil the egg and chop it.",
        "Drain the tuna.",
        "Mix with the vegetables and yogurt.",
        "Dress with lemon.",
      ],
    },
    ru: {
      name: "Салат с тунцом и яйцом",
      description: "Быстрый белковый салат с тунцом.",
      steps: [
        "Отварите яйцо, нарежьте.",
        "Слейте жидкость с тунца.",
        "Смешайте с овощами и йогуртом.",
        "Заправьте лимоном.",
      ],
    },
  },
  microwave_rice_tuna: {
    en: {
      name: "Microwave rice with tuna",
      description: "A hearty lunch ready in 10 minutes.",
      steps: [
        "Boil the rice or reheat a ready portion.",
        "Add the tuna and tomatoes.",
        "Sprinkle with cheese.",
        "Microwave for 2 minutes.",
      ],
    },
    ru: {
      name: "Рис с тунцом в микроволновке",
      description: "Питательный обед, который готовится за 10 минут.",
      steps: [
        "Отварите рис или разогрейте готовую порцию.",
        "Добавьте тунец и томаты.",
        "Посыпьте сыром.",
        "Грейте 2 минуты в микроволновке.",
      ],
    },
  },
  salmon_pan: {
    en: {
      name: "Pan-seared salmon with spinach",
      description: "Tender salmon with spinach in olive oil.",
      steps: [
        "Pat the fish dry with kitchen paper.",
        "Fry in olive oil for 3 minutes on each side.",
        "Add the spinach and cook for 2 minutes.",
        "Finish with lemon.",
      ],
    },
    ru: {
      name: "Лосось на сковороде со шпинатом",
      description: "Нежный лосось со шпинатом на оливковом масле.",
      steps: [
        "Обсушите рыбу бумажным полотенцем.",
        "Жарьте на оливковом масле по 3 минуты с каждой стороны.",
        "Добавьте шпинат, тушите 2 минуты.",
        "Сбрызните лимоном.",
      ],
    },
  },
  beef_steak: {
    en: {
      name: "Pan-seared beef steak",
      description: "Juicy beef steak with potatoes.",
      steps: [
        "Let the meat come to room temperature.",
        "Sear the steak over high heat for 3 minutes on each side.",
        "Add the butter and spices.",
        "Rest for 5 minutes before serving.",
      ],
    },
    ru: {
      name: "Стейк из говядины на сковороде",
      description: "Сочный стейк из говядины с картофелем.",
      steps: [
        "Дайте мясу достичь комнатной температуры.",
        "Обжарьте стейк на сильном огне по 3 минуты с каждой стороны.",
        "Добавьте масло и специи.",
        "Дайте отдохнуть 5 минут перед подачей.",
      ],
    },
  },
  baked_chicken: {
    en: {
      name: "Baked chicken thigh with potatoes",
      description: "Golden chicken thigh with potatoes and carrots.",
      steps: [
        "Preheat the oven to 200°C.",
        "Chop the potatoes and carrots.",
        "Arrange the meat and vegetables on a baking tray.",
        "Bake for 45 minutes.",
      ],
    },
    ru: {
      name: "Запечённое куриное бедро с картофелем",
      description: "Румяное бедро с картофелем и морковью в духовке.",
      steps: [
        "Разогрейте духовку до 200°C.",
        "Нарежьте картофель и морковь.",
        "Выложите мясо и овощи на противень.",
        "Запекайте 45 минут.",
      ],
    },
  },
  omelette_veg: {
    en: {
      name: "Vegetable omelette",
      description: "A light dinner of omelette, zucchini and tomatoes.",
      steps: [
        "Dice the vegetables.",
        "Fry the vegetables in oil.",
        "Pour over the whisked eggs.",
        "Sprinkle with cheese and cover for 3 minutes.",
      ],
    },
    ru: {
      name: "Омлет с овощами",
      description: "Лёгкий ужин из омлета, кабачка и томатов.",
      steps: [
        "Нарежьте овощи кубиками.",
        "Обжарьте овощи на масле.",
        "Залейте взбитыми яйцами.",
        "Посыпьте сыром и накройте крышкой на 3 минуты.",
      ],
    },
  },
  fish_grill: {
    en: {
      name: "Grilled fish with vegetables",
      description: "Salmon with zucchini and pepper on a grill pan.",
      steps: [
        "Heat the grill pan.",
        "Brush the fish and vegetables with oil.",
        "Fry the fish for 4 minutes on each side.",
        "Fry the vegetables for 6 minutes and serve with lemon.",
      ],
    },
    ru: {
      name: "Рыба на гриле с овощами",
      description: "Лосось с кабачком и перцем на сковороде-гриль.",
      steps: [
        "Разогрейте сковороду-гриль.",
        "Смажьте рыбу и овощи маслом.",
        "Жарьте рыбу по 4 минуты с каждой стороны.",
        "Овощи жарьте 6 минут, подавайте с лимоном.",
      ],
    },
  },
  mushroom_pasta: {
    en: {
      name: "Mushroom pasta",
      description: "Creamy pasta with button mushrooms and sour cream.",
      steps: [
        "Cook the pasta.",
        "Fry the onion and mushrooms.",
        "Add the sour cream and simmer for 3 minutes.",
        "Toss the sauce with the pasta.",
      ],
    },
    ru: {
      name: "Паста с грибами",
      description: "Кремовая паста с шампиньонами и сметаной.",
      steps: [
        "Отварите пасту.",
        "Обжарьте лук и грибы.",
        "Добавьте сметану, тушите 3 минуты.",
        "Смешайте соус с пастой.",
      ],
    },
  },
  airfryer_cutlets: {
    en: {
      name: "Air fryer chicken cutlets",
      description: "Juicy chicken cutlets with very little oil.",
      steps: [
        "Mince the meat with the onion.",
        "Add the egg and soaked bread.",
        "Shape the cutlets.",
        "Cook in the air fryer for 18 minutes at 180°C.",
      ],
    },
    ru: {
      name: "Котлетки в аэрогриле",
      description: "Сочные куриные котлетки без большого количества масла.",
      steps: [
        "Прокрутите мясо с луком.",
        "Добавьте яйцо и размоченный хлеб.",
        "Сформируйте котлетки.",
        "Готовьте в аэрогриле 18 минут при 180°C.",
      ],
    },
  },
  tofu_veg: {
    en: {
      name: "Pan-fried tofu with vegetables",
      description: "Tofu with pepper, broccoli and sesame.",
      steps: [
        "Dice the tofu.",
        "Fry the vegetables in oil for 6 minutes.",
        "Add the tofu and soy sauce.",
        "Sprinkle with sesame.",
      ],
    },
    ru: {
      name: "Тофу с овощами на сковороде",
      description: "Тофу с перцем, брокколи и кунжутом.",
      steps: [
        "Нарежьте тофу кубиками.",
        "Жарьте овощи на масле 6 минут.",
        "Добавьте тофу и соевый соус.",
        "Посыпьте кунжутом.",
      ],
    },
  },
  rice_egg: {
    en: {
      name: "Rice with egg and vegetables",
      description: "Hearty rice with egg and a vegetable mix.",
      steps: [
        "Boil the rice.",
        "Fry the vegetables with the egg.",
        "Add the rice and soy sauce.",
        "Stir and serve.",
      ],
    },
    ru: {
      name: "Рис с яйцом и овощами",
      description: "Питательный рис с яйцом и овощной смесью.",
      steps: [
        "Отварите рис.",
        "Жарьте овощи с яйцом.",
        "Добавьте рис и соевый соус.",
        "Перемешайте и подавайте.",
      ],
    },
  },
  cottage_herbs: {
    en: {
      name: "Cottage cheese with herbs and egg",
      description: "A quick dinner from cottage cheese.",
      steps: [
        "Mix the cottage cheese with the egg.",
        "Add the herbs and salt.",
        "Microwave for 2 minutes.",
        "Serve with sour cream.",
      ],
    },
    ru: {
      name: "Творог с зеленью и яйцом",
      description: "Быстрый ужин из творога.",
      steps: [
        "Смешайте творог с яйцом.",
        "Добавьте зелень и соль.",
        "Грейте 2 минуты в микроволновке.",
        "Заправьте сметаной.",
      ],
    },
  },
  soup_microwave: {
    en: {
      name: "Quick vegetable soup",
      description: "A light soup from frozen vegetables.",
      steps: [
        "Finely chop the potatoes and carrots.",
        "Cover with water and microwave for 6 minutes.",
        "Add the tomatoes and vegetable mix.",
        "Microwave for 4 more minutes and finish with oil.",
      ],
    },
    ru: {
      name: "Быстрый овощной суп",
      description: "Лёгкий суп из замороженных овощей.",
      steps: [
        "Нарежьте картофель и морковь мелко.",
        "Залейте водой, грейте 6 минут.",
        "Добавьте томаты и овощную смесь.",
        "Грейте ещё 4 минуты, заправьте маслом.",
      ],
    },
  },
  shrimp_pan: {
    en: {
      name: "Pan-fried shrimp with pepper",
      description: "A quick premium dinner with shrimp.",
      steps: [
        "Heat the oil with the garlic.",
        "Fry the shrimp for 2 minutes on each side.",
        "Add the pepper and cook for 3 minutes.",
        "Finish with lemon.",
      ],
    },
    ru: {
      name: "Креветки на сковороде с перцем",
      description: "Быстрый премиальный ужин с креветками.",
      steps: [
        "Разогрейте масло с чесноком.",
        "Жарьте креветки по 2 минуты с каждой стороны.",
        "Добавьте перец, тушите 3 минуты.",
        "Заправьте лимоном.",
      ],
    },
  },
  avocado_chicken: {
    en: {
      name: "Chicken fillet with avocado",
      description: "Juicy fillet with avocado and lettuce.",
      steps: [
        "Fry the fillet in olive oil.",
        "Slice the avocado.",
        "Arrange the lettuce, chicken and avocado on a plate.",
        "Dress with lemon.",
      ],
    },
    ru: {
      name: "Куриное филе с авокадо",
      description: "Сочное филе с авокадо и салатом.",
      steps: [
        "Жарьте филе на оливковом масле.",
        "Нарежьте авокадо.",
        "Выложите салат, курицу и авокадо на тарелку.",
        "Заправьте лимоном.",
      ],
    },
  },
  pork_apple: {
    en: {
      name: "Pork with apples",
      description: "Baked pork with apples and potatoes.",
      steps: [
        "Preheat the oven to 190°C.",
        "Chop the meat, apples and potatoes.",
        "Arrange on a baking tray with the onion.",
        "Bake for 40 minutes.",
      ],
    },
    ru: {
      name: "Свинина с яблоками",
      description: "Запечённая свинина с яблоками и картофелем.",
      steps: [
        "Разогрейте духовку до 190°C.",
        "Нарежьте мясо, яблоки и картофель.",
        "Выложите на противень с луком.",
        "Запекайте 40 минут.",
      ],
    },
  },
};
