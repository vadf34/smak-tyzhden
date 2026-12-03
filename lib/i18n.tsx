"use client";

import { createContext, useCallback, useContext, useEffect, useMemo } from "react";
import type { ReactNode } from "react";
import type { Lang, MealType, Product, Recipe } from "./types";

export type { Lang };
export { LANGS };

const LANGS: { id: Lang; label: string; short: string }[] = [
  { id: "uk", label: "Українська", short: "UA" },
  { id: "en", label: "English", short: "EN" },
  { id: "ru", label: "Русский", short: "РУ" },
];

type Vars = Record<string, string | number>;

// Ukrainian is the source language: `tr` looks up the English/Russian text by
// the Ukrainian string, so a missing translation safely falls back to Ukrainian.
const EN: Record<string, string> = {
  // Common
  "Назад": "Back",
  "Закрити": "Close",
  "Зменшити": "Decrease",
  "Збільшити": "Increase",
  "Крок": "Step",
  "Каталог: {n} страв • джерело: {source}": "Catalog: {n} dishes • source: {source}",
  "Крок {step} з {total}": "Step {step} of {total}",
  "з": "of",
  "Перезапустити всі етапи": "Restart all steps",
  "Налаштування": "Settings",
  "Налаштування плану": "Plan settings",
  "Смак тижня": "Taste of the Week",
  "план під бюджет": "budget meal planner",
  "Зберегти й закрити": "Save and close",
  "Далі": "Next",
  "Готово": "Done",
  "Фото": "Photo",
  "фото": "photo",
  "Так": "Yes",
  "Ні": "No",

  // Onboarding
  "Де купуємо продукти?": "Where do you shop?",
  "Оберіть магазини — ціни беремо саме звідти": "Pick the stores whose prices we should use",
  "Хто буде їсти?": "Who is eating?",
  "Порції залежать від віку дітей": "Portions depend on the children’s ages",
  "Скільки прийомів їжі?": "How many meals a day?",
  "Розділіть страви для себе та для всієї сім’ї": "Split dishes between you and the whole family",
  "Бюджет на тиждень": "Weekly budget",
  "Перерахуємо кошик під вашу суму": "We will fit the basket to your amount",
  "Чи є алергії?": "Any allergies?",
  "Приберемо небезпечні продукти з меню": "We will keep unsafe products out of the menu",
  "Що не готуємо?": "What won’t you cook?",
  "Додайте продукти, які не хочете бачити": "Add products you don’t want to see",
  "Що є на кухні?": "What’s in your kitchen?",
  "Підберемо рецепти під вашу техніку": "We will match recipes to your equipment",
  "Перший обраний магазин — головний для розрахунку цін.": "The first store you pick is the main one for prices.",
  "Дорослі": "Adults",
  "Одна порція — це приблизно 2000 ккал на день": "One portion is about 2,000 kcal a day",
  "Є діти?": "Any children?",
  "Врахуємо вік і менші порції": "We account for age and smaller portions",
  "Дитина {n}": "Child {n}",
  "Вік дитини {n}": "Child {n} age",
  "рік": "year",
  "роки": "years",
  "років": "years",
  "{n}% порції": "{n}% of a portion",
  "Видалити дитину": "Remove child",
  "Додати дитину": "Add child",
  "Готуємо на {n} людей. Спільні страви — {n} порцій за одне приготування.": "Cooking for {n} people. Shared dishes make {n} portions per cook.",
  "Ваші особисті прийоми їжі": "Your personal meals",
  "Тільки для вас": "Just for you",
  "1 порція, готуємо окремо": "1 portion, cooked separately",
  "Готуємо одну страву на всю родину": "One dish for the whole family",
  "Для всієї сім’ї": "For the whole family",
  "{n} порцій за одне приготування": "{n} portions per cook",
  "Особисті страви рахуються як 1 порція, спільні — як {n}. Так ми точно підрахуємо вагу продуктів і ціну.": "Personal dishes count as 1 portion, shared ones as {n}. That keeps weights and prices exact.",
  "≈ {n} ₴ на людину на тиждень": "≈ {n} ₴ per person per week",
  "Немає алергій": "No allergies",
  "Наприклад, селера": "For example, celery",
  "Швидкий вибір": "Quick picks",
  "Натисніть, щоб додати": "Tap to add",
  "Обрані продукти": "Selected products",
  "Натисніть ×, щоб прибрати": "Tap × to remove",
  "Видалити {value}": "Remove {value}",
  "Рецепти підбираються лише під обрану техніку.": "Recipes only use the equipment you selected.",
  "Зібрати раціон": "Build my plan",
  "Зміна бюджету автоматично перерахує страви, вагу інгредієнтів та кошик.": "Changing the budget instantly recalculates dishes, ingredient weights and the basket.",
  "Базовий": "Basic",
  "Оптимальний": "Optimal",
  "Із запасом": "With reserve",
  "Прості ситні страви: крупи, овочі, курка, яйця": "Simple filling dishes: grains, vegetables, chicken, eggs",
  "Різноманітне меню з рибою, сиром і свіжими овочами": "A varied menu with fish, cheese and fresh vegetables",
  "Червона риба, свіжа зелень, будь-які овочі": "Salmon, fresh herbs, any vegetables",

  // Plan
  "Твій план харчування": "Your meal plan",
  "Тиждень • {store} • {n} ос.": "Week • {store} • {n} people",
  "Відкрити список покупок ({n})": "Open shopping list ({n})",
  "Усі рецепти": "All recipes",
  "{n} страв з усього світу • фото, кроки, ціни": "{n} dishes from around the world • photos, steps, prices",
  "На сім’ю щодня • {n}% від норми": "For the family daily • {n}% of the norm",
  "Вартість плану": "Plan cost",
  "з бюджету {money}": "of a {money} budget",
  "≈ {money} / людину": "≈ {money} / person",
  "Залишається {money}": "{money} left",
  "Перевищення {money}": "{money} over budget",
  "Розклад на тиждень": "Weekly schedule",
  "{n} страв • {n} порцій": "{n} dishes • {m} portions",
  "{money}/порція": "{money}/portion",
  "Немає страв на цей день": "No dishes for this day",
  "для вас": "for you",
  "Детальніше": "Details",
  "Спільні страви готуються один раз на {n} порцій — так ми економимо час і гроші.": "Shared dishes are cooked once for {n} portions — saving time and money.",
  "Калорійність": "Calories",
  "Норма: {n} ккал": "Target: {n} kcal",
  "kcal/день": "kcal/day",

  // Day sheet
  "До всіх страв дня": "All dishes of the day",
  "{n} страв • {n} порцій • {money}": "{n} dishes • {m} portions • {money}",
  "На цей день не обрано жодної страви. Увімкніть прийоми їжі в налаштуваннях.": "No dishes selected for this day. Turn on meals in settings.",
  "{n} хв • {n} порцій • {n} ккал": "{n} min • {m} portions • {p} kcal",

  // Catalog
  "Усі": "All",
  "Сніданки": "Breakfasts",
  "Обіди": "Lunches",
  "Вечері": "Dinners",
  "Супи": "Soups",
  "Салати": "Salads",
  "Випічка": "Baking",
  "Десерти": "Desserts",
  "Перекуси": "Snacks",
  "Рецепт": "Recipe",
  "{n} страв • {n} з фото • світова кухня": "{n} dishes • {m} with photos • world cuisine",
  "Пошук страви, країни чи продукту": "Search a dish, country or product",
  "Очистити пошук": "Clear search",
  "Нічого не знайдено": "Nothing found",
  "Знайдено {n} страв": "{n} dishes found",
  "Спробуйте інший запит": "Try another query",
  "Наприклад: борщ, курка, сир, Італія, суп": "For example: borscht, chicken, cheese, Italy, soup",
  "{n} хв": "{n} min",
  "Показати ще ({n})": "Show more ({n})",
  "Показати менше": "Show less",

  // Recipe detail
  "Ккал": "Kcal",
  "Білки": "Protein",
  "Жири": "Fat",
  "Вуглеводи": "Carbs",
  "Алергени: {list}": "Allergens: {list}",
  "Інгредієнти": "Ingredients",
  "Приготування": "Method",
  "Замінити на «{name}»": "Swap for “{name}”",
  "Немає альтернативи за ваших обмежень": "No alternative within your restrictions",
  "порц.": "serv.",

  // Settings
  "≈ {n} ₴ на людину": "≈ {n} ₴ per person",
  "Склад сім’ї": "Family",
  "Повна порція": "Full portion",
  "Діти": "Children",
  "Менші порції за віком": "Smaller portions by age",
  "{n} р.": "{n} y.o.",
  "+ Додати дитину": "+ Add child",
  "Головний магазин": "Main store",
  "Перерахунок цін відбудеться одразу": "Prices update immediately",
  "Перераховано автоматично: кошик {money}, {n} позицій.": "Recalculated automatically: basket {money}, {n} items.",
  "Переглянути всі {n} рецептів": "Browse all {n} recipes",
  "Зміни зберігаються в цьому пристрої": "Changes are stored on this device",
  "Каталог: {n} страв • {source}": "Catalog: {n} dishes • {source}",
  "Мова інтерфейсу": "Interface language",
  "Мова": "Language",

  // Shopping
  "Список покупок": "Shopping list",
  "{store} • ціни орієнтовні": "{store} • approximate prices",
  "Мережа для цін": "Store for prices",
  "Зібрано": "Collected",
  "із {n}": "of {n}",
  "Відмічай, що вже є вдома": "Tick what you already have",
  "Залишилось купити": "Left to buy",
  "{n} поз.": "{n} items",
  "Найкраща ціна серед мереж": "Best price across stores",
  "Дешевше в {store}: {price}": "Cheaper at {store}: {price}",
  "Готово, до плану": "Done, back to plan",
  "Ціни середні для обраної мережі, можуть відрізнятися в магазині": "Average prices for the selected store; may differ in the shop",

  // Generating
  "Дивимося актуальні ціни в «{store}»": "Checking current prices at “{store}”",
  "Рахуємо норму калорій та БЖВ": "Calculating calories and macros",
  "Прибираємо стоп-продукти та алергени": "Removing stop products and allergens",
  "Підбираємо збалансовані страви на тиждень": "Choosing balanced dishes for the week",
  "Готуємо ваш раціон": "Building your meal plan",
  "Це займе кілька секунд": "This takes a few seconds",
  "Плануємо 7 днів уперед": "Planning 7 days ahead",

  // Errors / misc
  "Щось пішло не так": "Something went wrong",
  "Спробуйте ще раз": "Try again",
  "Завантаження…": "Loading…",
  "Весь тиждень": "Whole week",
  "г": "g",
  "мл": "ml",
  "кг": "kg",
  "л": "l",
  "шт.": "pcs",
};

const RU: Record<string, string> = {
  // Common
  "Назад": "Назад",
  "Закрити": "Закрыть",
  "Зменшити": "Уменьшить",
  "Збільшити": "Увеличить",
  "Крок": "Шаг",
  "Каталог: {n} страв • джерело: {source}": "Каталог: {n} блюд • источник: {source}",
  "Крок {step} з {total}": "Шаг {step} из {total}",
  "з": "из",
  "Перезапустити всі етапи": "Перезапустить все этапы",
  "Налаштування": "Настройки",
  "Налаштування плану": "Настройки плана",
  "Смак тижня": "Вкус недели",
  "план під бюджет": "план под бюджет",
  "Зберегти й закрити": "Сохранить и закрыть",
  "Далі": "Далее",
  "Готово": "Готово",
  "Фото": "Фото",
  "фото": "фото",
  "Так": "Да",
  "Ні": "Нет",

  // Onboarding
  "Де купуємо продукти?": "Где покупаем продукты?",
  "Оберіть магазини — ціни беремо саме звідти": "Выберите магазины — оттуда берём цены",
  "Хто буде їсти?": "Кто будет есть?",
  "Порції залежать від віку дітей": "Порции зависят от возраста детей",
  "Скільки прийомів їжі?": "Сколько приёмов пищи?",
  "Розділіть страви для себе та для всієї сім’ї": "Разделите блюда для себя и для всей семьи",
  "Бюджет на тиждень": "Бюджет на неделю",
  "Перерахуємо кошик під вашу суму": "Пересчитаем корзину под вашу сумму",
  "Чи є алергії?": "Есть аллергии?",
  "Приберемо небезпечні продукти з меню": "Уберём опасные продукты из меню",
  "Що не готуємо?": "Что не готовим?",
  "Додайте продукти, які не хочете бачити": "Добавьте продукты, которые не хотите видеть",
  "Що є на кухні?": "Что есть на кухне?",
  "Підберемо рецепти під вашу техніку": "Подберём рецепты под вашу технику",
  "Перший обраний магазин — головний для розрахунку цін.": "Первый выбранный магазин — главный для расчёта цен.",
  "Дорослі": "Взрослые",
  "Одна порція — це приблизно 2000 ккал на день": "Одна порция — примерно 2000 ккал в день",
  "Є діти?": "Есть дети?",
  "Врахуємо вік і менші порції": "Учтём возраст и меньшие порции",
  "Дитина {n}": "Ребёнок {n}",
  "Вік дитини {n}": "Возраст ребёнка {n}",
  "рік": "год",
  "роки": "года",
  "років": "лет",
  "{n}% порції": "{n}% порции",
  "Видалити дитину": "Удалить ребёнка",
  "Додати дитину": "Добавить ребёнка",
  "Готуємо на {n} людей. Спільні страви — {n} порцій за одне приготування.": "Готовим на {n} человек. Общие блюда — {n} порций за одно приготовление.",
  "Ваші особисті прийоми їжі": "Ваши личные приёмы пищи",
  "Тільки для вас": "Только для вас",
  "1 порція, готуємо окремо": "1 порция, готовим отдельно",
  "Готуємо одну страву на всю родину": "Готовим одно блюдо на всю семью",
  "Для всієї сім’ї": "Для всей семьи",
  "{n} порцій за одне приготування": "{n} порций за одно приготовление",
  "Особисті страви рахуються як 1 порція, спільні — як {n}. Так ми точно підрахуємо вагу продуктів і ціну.": "Личные блюда считаются как 1 порция, общие — как {n}. Так мы точно посчитаем вес продуктов и цену.",
  "≈ {n} ₴ на людину на тиждень": "≈ {n} ₴ на человека в неделю",
  "Немає алергій": "Нет аллергий",
  "Наприклад, селера": "Например, сельдерей",
  "Швидкий вибір": "Быстрый выбор",
  "Натисніть, щоб додати": "Нажмите, чтобы добавить",
  "Обрані продукти": "Выбранные продукты",
  "Натисніть ×, щоб прибрати": "Нажмите ×, чтобы убрать",
  "Видалити {value}": "Удалить {value}",
  "Рецепти підбираються лише під обрану техніку.": "Рецепты подбираются только под выбранную технику.",
  "Зібрати раціон": "Собрать рацион",
  "Зміна бюджету автоматично перерахує страви, вагу інгредієнтів та кошик.": "Изменение бюджета сразу пересчитает блюда, вес ингредиентов и корзину.",
  "Базовий": "Базовый",
  "Оптимальний": "Оптимальный",
  "Із запасом": "С запасом",
  "Прості ситні страви: крупи, овочі, курка, яйця": "Простые сытные блюда: крупы, овощи, курица, яйца",
  "Різноманітне меню з рибою, сиром і свіжими овочами": "Разнообразное меню с рыбой, сыром и свежими овощами",
  "Червона риба, свіжа зелень, будь-які овочі": "Красная рыба, свежая зелень, любые овощи",

  // Plan
  "Твій план харчування": "Твой план питания",
  "Тиждень • {store} • {n} ос.": "Неделя • {store} • {n} чел.",
  "Відкрити список покупок ({n})": "Открыть список покупок ({n})",
  "Усі рецепти": "Все рецепты",
  "{n} страв з усього світу • фото, кроки, ціни": "{n} блюд со всего мира • фото, шаги, цены",
  "На сім’ю щодня • {n}% від норми": "На семью ежедневно • {n}% от нормы",
  "Вартість плану": "Стоимость плана",
  "з бюджету {money}": "из бюджета {money}",
  "≈ {money} / людину": "≈ {money} / человека",
  "Залишається {money}": "Остаётся {money}",
  "Перевищення {money}": "Превышение {money}",
  "Розклад на тиждень": "Расписание на неделю",
  "{n} страв • {n} порцій": "{n} блюд • {m} порций",
  "{money}/порція": "{money}/порция",
  "Немає страв на цей день": "Нет блюд на этот день",
  "для вас": "для вас",
  "Детальніше": "Подробнее",
  "Спільні страви готуються один раз на {n} порцій — так ми економимо час і гроші.": "Общие блюда готовятся один раз на {n} порций — так мы экономим время и деньги.",
  "Калорійність": "Калорийность",
  "Норма: {n} ккал": "Норма: {n} ккал",
  "kcal/день": "ккал/день",

  // Day sheet
  "До всіх страв дня": "Ко всем блюдам дня",
  "{n} страв • {n} порцій • {money}": "{n} блюд • {m} порций • {money}",
  "На цей день не обрано жодної страви. Увімкніть прийоми їжі в налаштуваннях.": "На этот день не выбрано ни одного блюда. Включите приёмы пищи в настройках.",
  "{n} хв • {n} порцій • {n} ккал": "{n} мин • {m} порций • {p} ккал",

  // Catalog
  "Усі": "Все",
  "Сніданки": "Завтраки",
  "Обіди": "Обеды",
  "Вечері": "Ужины",
  "Супи": "Супы",
  "Салати": "Салаты",
  "Випічка": "Выпечка",
  "Десерти": "Десерты",
  "Перекуси": "Перекусы",
  "Рецепт": "Рецепт",
  "{n} страв • {n} з фото • світова кухня": "{n} блюд • {m} с фото • мировая кухня",
  "Пошук страви, країни чи продукту": "Поиск блюда, страны или продукта",
  "Очистити пошук": "Очистить поиск",
  "Нічого не знайдено": "Ничего не найдено",
  "Знайдено {n} страв": "Найдено {n} блюд",
  "Спробуйте інший запит": "Попробуйте другой запрос",
  "Наприклад: борщ, курка, сир, Італія, суп": "Например: борщ, курица, сыр, Италия, суп",
  "{n} хв": "{n} мин",
  "Показати ще ({n})": "Показать ещё ({n})",
  "Показати менше": "Показать меньше",

  // Recipe detail
  "Ккал": "Ккал",
  "Білки": "Белки",
  "Жири": "Жиры",
  "Вуглеводи": "Углеводы",
  "Алергени: {list}": "Аллергены: {list}",
  "Інгредієнти": "Ингредиенты",
  "Приготування": "Приготовление",
  "Замінити на «{name}»": "Заменить на «{name}»",
  "Немає альтернативи за ваших обмежень": "Нет альтернативы при ваших ограничениях",
  "порц.": "порц.",

  // Settings
  "≈ {n} ₴ на людину": "≈ {n} ₴ на человека",
  "Склад сім’ї": "Состав семьи",
  "Повна порція": "Полная порция",
  "Діти": "Дети",
  "Менші порції за віком": "Меньшие порции по возрасту",
  "{n} р.": "{n} л.",
  "+ Додати дитину": "+ Добавить ребёнка",
  "Головний магазин": "Главный магазин",
  "Перерахунок цін відбудеться одразу": "Пересчёт цен произойдёт сразу",
  "Перераховано автоматично: кошик {money}, {n} позицій.": "Пересчитано автоматически: корзина {money}, {n} позиций.",
  "Переглянути всі {n} рецептів": "Посмотреть все {n} рецептов",
  "Зміни зберігаються в цьому пристрої": "Изменения сохраняются на этом устройстве",
  "Каталог: {n} страв • {source}": "Каталог: {n} блюд • {source}",
  "Мова інтерфейсу": "Язык интерфейса",
  "Мова": "Язык",

  // Shopping
  "Список покупок": "Список покупок",
  "{store} • ціни орієнтовні": "{store} • цены ориентировочные",
  "Мережа для цін": "Сеть для цен",
  "Зібрано": "Собрано",
  "із {n}": "из {n}",
  "Відмічай, що вже є вдома": "Отмечай, что уже есть дома",
  "Залишилось купити": "Осталось купить",
  "{n} поз.": "{n} поз.",
  "Найкраща ціна серед мереж": "Лучшая цена среди сетей",
  "Дешевше в {store}: {price}": "Дешевле в {store}: {price}",
  "Готово, до плану": "Готово, к плану",
  "Ціни середні для обраної мережі, можуть відрізнятися в магазині": "Средние цены для выбранной сети, могут отличаться в магазине",

  // Generating
  "Дивимося актуальні ціни в «{store}»": "Смотрим актуальные цены в «{store}»",
  "Рахуємо норму калорій та БЖВ": "Считаем норму калорий и БЖУ",
  "Прибираємо стоп-продукти та алергени": "Убираем стоп-продукты и аллергены",
  "Підбираємо збалансовані страви на тиждень": "Подбираем сбалансированные блюда на неделю",
  "Готуємо ваш раціон": "Готовим ваш рацион",
  "Це займе кілька секунд": "Это займёт несколько секунд",
  "Плануємо 7 днів уперед": "Планируем на 7 дней вперёд",

  // Errors / misc
  "Щось пішло не так": "Что-то пошло не так",
  "Спробуйте ще раз": "Попробуйте ещё раз",
  "Завантаження…": "Загрузка…",
  "Весь тиждень": "Вся неделя",
  "г": "г",
  "мл": "мл",
  "кг": "кг",
  "л": "л",
  "шт.": "шт.",
};

const DICTS: Record<Exclude<Lang, "uk">, Record<string, string>> = { en: EN, ru: RU };

export function tr(lang: Lang, text: string, vars?: Vars): string {
  const template = lang === "uk" ? text : (DICTS[lang][text] ?? text);
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, key) => {
    const value = vars[key];
    return value === undefined ? match : String(value);
  });
}

export function localeOf(lang: Lang): string {
  return lang === "uk" ? "uk-UA" : lang === "ru" ? "ru-RU" : "en-US";
}

export function formatNumber(value: number, lang: Lang, digits = 0): string {
  return value.toLocaleString(localeOf(lang), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function formatMoney(value: number, lang: Lang): string {
  return `${Math.round(value).toLocaleString(localeOf(lang))} ₴`;
}

export function detectLang(): Lang {
  if (typeof navigator === "undefined") return "uk";
  const code = (navigator.languages?.[0] ?? navigator.language ?? "uk").toLowerCase();
  if (code.startsWith("en")) return "en";
  if (code.startsWith("ru")) return "ru";
  return "uk";
}

const DAY_LABELS_I18N: Record<Lang, string[]> = {
  uk: ["Понеділок", "Вівторок", "Середа", "Четвер", "П’ятниця", "Субота", "Неділя"],
  en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
  ru: ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"],
};

const DAY_SHORT_I18N: Record<Lang, string[]> = {
  uk: ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "НД"],
  en: ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
  ru: ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"],
};

export function dayLabels(lang: Lang): string[] {
  return DAY_LABELS_I18N[lang];
}

export function dayShort(lang: Lang): string[] {
  return DAY_SHORT_I18N[lang];
}

const MEAL_LABELS_I18N: Record<Lang, Record<MealType, string>> = {
  uk: { breakfast: "Сніданок", lunch: "Обід", dinner: "Вечеря" },
  en: { breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner" },
  ru: { breakfast: "Завтрак", lunch: "Обед", dinner: "Ужин" },
};

export function mealLabels(lang: Lang): Record<MealType, string> {
  return MEAL_LABELS_I18N[lang];
}

const FAMILY_LABELS_I18N: Record<Lang, Record<MealType, string>> = {
  uk: { breakfast: "Спільні сніданки", lunch: "Спільні обіди", dinner: "Спільні вечері" },
  en: { breakfast: "Shared breakfasts", lunch: "Shared lunches", dinner: "Shared dinners" },
  ru: { breakfast: "Общие завтраки", lunch: "Общие обеды", dinner: "Общие ужины" },
};

export function familyLabels(lang: Lang): Record<MealType, string> {
  return FAMILY_LABELS_I18N[lang];
}

const CATEGORY_LABELS_I18N: Record<Lang, Record<string, string>> = {
  uk: {
    breakfast: "Сніданок", lunch: "Обід", dinner: "Вечеря", dessert: "Десерт",
    snack: "Перекус", soup: "Суп", salad: "Салат", bread: "Випічка", drink: "Напій",
    sauce: "Соус", side: "Гарнір", main: "Основна страва",
  },
  en: {
    breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", dessert: "Dessert",
    snack: "Snack", soup: "Soup", salad: "Salad", bread: "Baking", drink: "Drink",
    sauce: "Sauce", side: "Side dish", main: "Main course",
  },
  ru: {
    breakfast: "Завтрак", lunch: "Обед", dinner: "Ужин", dessert: "Десерт",
    snack: "Перекус", soup: "Суп", salad: "Салат", bread: "Выпечка", drink: "Напиток",
    sauce: "Соус", side: "Гарнир", main: "Основное блюдо",
  },
};

export function categoryLabel(key: string | undefined, lang: Lang): string {
  return (key && CATEGORY_LABELS_I18N[lang][key]) || "";
}

const ALLERGEN_LABELS_I18N: Record<Lang, Record<string, string>> = {
  uk: {
    gluten: "глютен", milk: "молоко", eggs: "яйця", fish: "риба", seafood: "морепродукти",
    soy: "соя", nuts: "горіхи", peanut: "арахіс", sesame: "кунжут", honey: "мед", citrus: "цитрусові",
  },
  en: {
    gluten: "gluten", milk: "milk", eggs: "eggs", fish: "fish", seafood: "seafood",
    soy: "soy", nuts: "nuts", peanut: "peanut", sesame: "sesame", honey: "honey", citrus: "citrus",
  },
  ru: {
    gluten: "глютен", milk: "молоко", eggs: "яйца", fish: "рыба", seafood: "морепродукты",
    soy: "соя", nuts: "орехи", peanut: "арахис", sesame: "кунжут", honey: "мёд", citrus: "цитрусовые",
  },
};

export function allergenLabel(id: string, lang: Lang): string {
  return ALLERGEN_LABELS_I18N[lang][id] ?? id;
}

const ALLERGEN_NAMES_I18N: Record<Lang, Record<string, string>> = {
  uk: {
    nuts: "Горіхи", peanut: "Арахіс", milk: "Молоко", eggs: "Яйця", gluten: "Глютен",
    fish: "Риба", seafood: "Морепродукти", soy: "Соя", honey: "Мед", citrus: "Цитрусові", sesame: "Кунжут",
  },
  en: {
    nuts: "Nuts", peanut: "Peanut", milk: "Milk", eggs: "Eggs", gluten: "Gluten",
    fish: "Fish", seafood: "Seafood", soy: "Soy", honey: "Honey", citrus: "Citrus", sesame: "Sesame",
  },
  ru: {
    nuts: "Орехи", peanut: "Арахис", milk: "Молоко", eggs: "Яйца", gluten: "Глютен",
    fish: "Рыба", seafood: "Морепродукты", soy: "Соя", honey: "Мёд", citrus: "Цитрусовые", sesame: "Кунжут",
  },
};

export function allergenName(id: string, lang: Lang): string {
  return ALLERGEN_NAMES_I18N[lang][id] ?? id;
}

const EQUIPMENT_NAMES_I18N: Record<Lang, Record<string, string>> = {
  uk: {
    stove: "Плита", oven: "Духовка", microwave: "Мікрохвильовка", multicoocker: "Мультиварка",
    airfryer: "Аерогриль", blender: "Блендер", steamer: "Пароварка", grill_pan: "Сковорода-гриль",
  },
  en: {
    stove: "Stove", oven: "Oven", microwave: "Microwave", multicoocker: "Multicooker",
    airfryer: "Air fryer", blender: "Blender", steamer: "Steamer", grill_pan: "Grill pan",
  },
  ru: {
    stove: "Плита", oven: "Духовка", microwave: "Микроволновка", multicoocker: "Мультиварка",
    airfryer: "Аэрогриль", blender: "Блендер", steamer: "Пароварка", grill_pan: "Сковорода-гриль",
  },
};

export function equipmentName(id: string, lang: Lang): string {
  return EQUIPMENT_NAMES_I18N[lang][id] ?? id;
}

const STOP_TAG_LABELS_I18N: Record<Lang, Record<string, string>> = {
  uk: {
    pork: "Свинина", mushrooms: "Гриби", eggplant: "Баклажани", beef: "Яловичина",
    onions: "Цибуля", cilantro: "Кінза", olives: "Оливки", chicken_liver: "Печінка",
    cottage_cheese: "Кисломолочний сир", barley: "Перловка",
  },
  en: {
    pork: "Pork", mushrooms: "Mushrooms", eggplant: "Eggplant", beef: "Beef",
    onions: "Onion", cilantro: "Cilantro", olives: "Olives", chicken_liver: "Liver",
    cottage_cheese: "Cottage cheese", barley: "Barley",
  },
  ru: {
    pork: "Свинина", mushrooms: "Грибы", eggplant: "Баклажаны", beef: "Говядина",
    onions: "Лук", cilantro: "Кинза", olives: "Оливки", chicken_liver: "Печень",
    cottage_cheese: "Кисломолочный сыр", barley: "Перловка",
  },
};

export function stopTagLabel(id: string, lang: Lang): string {
  return STOP_TAG_LABELS_I18N[lang][id] ?? id;
}

const STORE_NAMES_I18N: Record<Lang, Record<string, { name: string; short: string }>> = {
  uk: {
    atb: { name: "АТБ-Маркет", short: "АТБ" }, silpo: { name: "Сільпо", short: "Сільпо" },
    novus: { name: "Novus", short: "Novus" }, varus: { name: "Varus", short: "Varus" },
    auchan: { name: "Ашан", short: "Ашан" }, fora: { name: "Фора", short: "Фора" },
    eko: { name: "Еко-Маркет", short: "Еко" }, metro: { name: "METRO", short: "METRO" },
  },
  en: {
    atb: { name: "ATB Market", short: "ATB" }, silpo: { name: "Silpo", short: "Silpo" },
    novus: { name: "Novus", short: "Novus" }, varus: { name: "Varus", short: "Varus" },
    auchan: { name: "Auchan", short: "Auchan" }, fora: { name: "Fora", short: "Fora" },
    eko: { name: "Eko Market", short: "Eko" }, metro: { name: "METRO", short: "METRO" },
  },
  ru: {
    atb: { name: "АТБ-Маркет", short: "АТБ" }, silpo: { name: "Сильпо", short: "Сильпо" },
    novus: { name: "Novus", short: "Novus" }, varus: { name: "Varus", short: "Varus" },
    auchan: { name: "Ашан", short: "Ашан" }, fora: { name: "Фора", short: "Фора" },
    eko: { name: "Эко-Маркет", short: "Эко" }, metro: { name: "METRO", short: "METRO" },
  },
};

export function storeName(id: string, lang: Lang): string {
  return STORE_NAMES_I18N[lang][id]?.name ?? id;
}

export function storeShort(id: string, lang: Lang): string {
  return STORE_NAMES_I18N[lang][id]?.short ?? id;
}

const STORE_DESCRIPTIONS_I18N: Record<Lang, Record<string, string>> = {
  uk: {
    atb: "Біля дому, низькі ціни", silpo: "Середні ціни, великий вибір", novus: "Свіжість і якість щодня",
    varus: "Зручно та вигідно", auchan: "Гіпермаркет, низькі ціни", fora: "Біля дому, зручно",
    eko: "Екологічні продукти", metro: "Закупівля для всієї сім’ї",
  },
  en: {
    atb: "Near home, low prices", silpo: "Mid-range prices, wide choice", novus: "Fresh and quality every day",
    varus: "Convenient and good value", auchan: "Hypermarket, low prices", fora: "Near home, convenient",
    eko: "Organic products", metro: "Buying for the whole family",
  },
  ru: {
    atb: "Рядом с домом, низкие цены", silpo: "Средние цены, большой выбор", novus: "Свежесть и качество каждый день",
    varus: "Удобно и выгодно", auchan: "Гипермаркет, низкие цены", fora: "Рядом с домом, удобно",
    eko: "Экологичные продукты", metro: "Закупка для всей семьи",
  },
};

export function storeDescription(id: string, lang: Lang): string {
  return STORE_DESCRIPTIONS_I18N[lang][id] ?? id;
}

const SHOPPING_CATEGORY_LABELS_I18N: Record<Lang, Record<string, string>> = {
  uk: {
    meat: "М’ясо, риба, яйця", veg: "Овочі, фрукти та зелень", grocery: "Бакалія, крупи, макарони",
    dairy: "Молочні продукти та сири", other: "Олія, соуси та спеції",
  },
  en: {
    meat: "Meat, fish, eggs", veg: "Vegetables, fruit and greens", grocery: "Pantry, grains, pasta",
    dairy: "Dairy and cheese", other: "Oil, sauces and spices",
  },
  ru: {
    meat: "Мясо, рыба, яйца", veg: "Овощи, фрукты и зелень", grocery: "Бакалея, крупы, макароны",
    dairy: "Молочные продукты и сыры", other: "Масло, соусы и специи",
  },
};

const SHOPPING_CATEGORY_UK: Record<string, string> = {
  "М'ясо, риба, яйця": "meat",
  "Овочі, фрукти та зелень": "veg",
  "Бакалія, крупи, макарони": "grocery",
  "Молочні продукти та сири": "dairy",
  "Олія, соуси та спеції": "other",
};

export function shoppingCategoryLabel(key: string, lang: Lang): string {
  const id = SHOPPING_CATEGORY_UK[key] ?? key;
  return SHOPPING_CATEGORY_LABELS_I18N[lang][id] ?? key;
}

export function localizedRecipeText(recipe: Recipe, lang: Lang): { name: string; description: string; steps: string[] } {
  if (lang === "uk") return { name: recipe.name, description: recipe.description, steps: recipe.steps };
  const text = recipe.i18n?.[lang];
  if (!text) return { name: recipe.name, description: recipe.description, steps: recipe.steps };
  return {
    name: text.name || recipe.name,
    description: text.description || recipe.description,
    steps: text.steps?.length ? text.steps : recipe.steps,
  };
}

export function productName(product: Product | undefined, lang: Lang): string {
  if (!product) return "";
  if (lang === "uk") return product.name;
  return product.nameI18n?.[lang] ?? product.name;
}

const countryNames = new Map<string, Intl.DisplayNames>();

export function countryName(recipe: Recipe, lang: Lang): string | undefined {
  if (!recipe.countryCode) return recipe.country;
  try {
    let display = countryNames.get(lang);
    if (!display) {
      display = new Intl.DisplayNames([localeOf(lang)], { type: "region" });
      countryNames.set(lang, display);
    }
    return display.of(recipe.countryCode) ?? recipe.country;
  } catch {
    return recipe.country;
  }
}

const fallbackContext = {
  lang: "uk" as Lang,
  setLang: (_lang: Lang) => {},
  t: (text: string, vars?: Vars) => tr("uk", text, vars),
};

const I18nContext = createContext(fallbackContext);

export function I18nProvider({
  lang,
  setLang,
  children,
}: {
  lang: Lang;
  setLang: (lang: Lang) => void;
  children: ReactNode;
}) {
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useCallback((text: string, vars?: Vars) => tr(lang, text, vars), [lang]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
