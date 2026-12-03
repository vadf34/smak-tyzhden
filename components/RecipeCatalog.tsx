"use client";

import { useMemo, useState } from "react";
import { Clock3, Flame, Globe2, Search, X } from "lucide-react";
import { RECIPES, PRODUCT_MAP } from "@/lib/data";
import { countryName, localeOf, localizedRecipeText, productName, useI18n } from "@/lib/i18n";
import type { Lang, Profile, Recipe } from "@/lib/types";
import RecipeDetail from "./RecipeDetail";
import RecipeImage from "./RecipeImage";
import { Button, Card, Container, ScreenShell, TopBar } from "./ui";

type Filter = "all" | "breakfast" | "lunch" | "dinner" | "soup" | "salad" | "bread" | "dessert" | "snack";

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "Усі" },
  { id: "breakfast", label: "Сніданки" },
  { id: "lunch", label: "Обіди" },
  { id: "dinner", label: "Вечері" },
  { id: "soup", label: "Супи" },
  { id: "salad", label: "Салати" },
  { id: "bread", label: "Випічка" },
  { id: "dessert", label: "Десерти" },
  { id: "snack", label: "Перекуси" },
];

const PAGE = 48;

function matches(recipe: Recipe, filter: Filter, query: string, lang: Lang): boolean {
  if (filter !== "all") {
    if (filter === "breakfast" || filter === "lunch" || filter === "dinner") {
      if (recipe.meal !== filter) return false;
    } else if (recipe.category !== filter) {
      return false;
    }
  }
  if (!query) return true;
  const needle = query.toLocaleLowerCase(localeOf(lang));
  const text = localizedRecipeText(recipe, lang);
  const country = countryName(recipe, lang) ?? "";
  if (text.name.toLocaleLowerCase(localeOf(lang)).includes(needle)) return true;
  if (country.toLocaleLowerCase(localeOf(lang)).includes(needle)) return true;
  if (text.description.toLocaleLowerCase(localeOf(lang)).includes(needle)) return true;
  return recipe.ingredients.some((ing) => {
    const product = PRODUCT_MAP[ing.productId];
    return (
      ing.productId.includes(needle) ||
      (product ? productName(product, lang).toLocaleLowerCase(localeOf(lang)).includes(needle) : false)
    );
  });
}

export default function RecipeCatalog({
  profile,
  onClose,
}: {
  profile: Profile;
  onClose: () => void;
}) {
  const { t, lang } = useI18n();
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE);
  const [openId, setOpenId] = useState<string | null>(null);
  const storeId = profile.stores[0] ?? "atb";

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: RECIPES.length };
    for (const recipe of RECIPES) {
      result[recipe.meal] = (result[recipe.meal] ?? 0) + 1;
      if (recipe.category) result[recipe.category] = (result[recipe.category] ?? 0) + 1;
    }
    return result;
  }, []);

  const filtered = useMemo(
    () =>
      RECIPES.filter((recipe) => matches(recipe, filter, query.trim(), lang)).sort(
        (a, b) =>
          (a.image ? 0 : 1) - (b.image ? 0 : 1) ||
          localizedRecipeText(a, lang).name.localeCompare(localizedRecipeText(b, lang).name, localeOf(lang)),
      ),
    [filter, query, lang],
  );

  const shown = filtered.slice(0, visible);
  const open = openId ? RECIPES.find((recipe) => recipe.id === openId) : undefined;
  const photoCount = useMemo(() => RECIPES.filter((recipe) => recipe.image).length, []);

  if (open) {
    return (
      <ScreenShell>
        <Container className="pt-5">
          <TopBar title={t("Рецепт")} onBack={() => setOpenId(null)} />
          <RecipeDetail recipe={open} portions={1} storeId={storeId} />
        </Container>
      </ScreenShell>
    );
  }

  return (
    <ScreenShell>
      <Container className="pt-5">
        <TopBar
          title={t("Усі рецепти")}
          subtitle={t("{n} страв • {n} з фото • світова кухня", { n: RECIPES.length, m: photoCount })}
          onBack={onClose}
        />

        <div className="relative mb-3">
          <Search size={17} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setVisible(PAGE);
            }}
            placeholder={t("Пошук страви, країни чи продукту")}
            className="h-12 w-full rounded-card border border-transparent bg-white pl-10 pr-10 text-sm font-semibold text-ink shadow-card outline-none placeholder:font-medium placeholder:text-muted focus:border-accent"
          />
          {query && (
            <button
              onClick={() => {
                setQuery("");
                setVisible(PAGE);
              }}
              className="pressed absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-canvas text-muted"
              aria-label={t("Очистити пошук")}
            >
              <X size={15} />
            </button>
          )}
        </div>

        <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {FILTERS.filter((item) => item.id === "all" || (counts[item.id] ?? 0) > 0).map((item) => {
            const active = filter === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setFilter(item.id);
                  setVisible(PAGE);
                }}
                className={`pressed flex min-h-[44px] shrink-0 items-center rounded-pill px-3.5 text-xs font-extrabold ${
                  active ? "bg-accent text-white shadow-float" : "bg-white text-ink shadow-card"
                }`}
                aria-pressed={active}
              >
                {t(item.label)}
                <span className={`ml-1.5 text-[10px] ${active ? "text-white/75" : "text-muted"}`}>
                  {counts[item.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mb-3 text-xs font-semibold text-muted">
          {filtered.length === 0
            ? t("Нічого не знайдено")
            : lang === "uk"
              ? `Знайдено ${filtered.length} ${filtered.length === 1 ? "страву" : filtered.length < 5 ? "страви" : "страв"}`
              : t("Знайдено {n} страв", { n: filtered.length })}
        </p>

        {filtered.length === 0 && (
          <Card className="p-6 text-center">
            <p className="text-2xl">🔍</p>
            <p className="mt-2 text-sm font-bold">{t("Спробуйте інший запит")}</p>
            <p className="mt-1 text-xs text-muted">{t("Наприклад: борщ, курка, сир, Італія, суп")}</p>
          </Card>
        )}

        <div className="grid grid-cols-2 gap-3">
          {shown.map((recipe) => (
            <button
              key={recipe.id}
              onClick={() => setOpenId(recipe.id)}
              className="pressed overflow-hidden rounded-card bg-white text-left shadow-card"
            >
              <div className="relative">
                <RecipeImage
                  src={recipe.image}
                  emoji={recipe.emoji}
                  name={localizedRecipeText(recipe, lang).name}
                  showName={false}
                  className="h-28 w-full"
                />
                {recipe.image && (
                  <span className="absolute right-1.5 top-1.5 rounded-pill bg-black/40 px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white">
                    {t("фото")}
                  </span>
                )}
              </div>
              <div className="p-2.5">
                <p className="line-clamp-2 min-h-[34px] text-[12px] font-extrabold leading-tight">{localizedRecipeText(recipe, lang).name}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[10px] font-semibold text-muted">
                  <span className="inline-flex items-center gap-0.5">
                    <Clock3 size={11} /> {t("{n} хв", { n: recipe.time })}
                  </span>
                  <span className="inline-flex items-center gap-0.5">
                    <Flame size={11} /> {Math.round(recipe.nutrition.kcal)}
                  </span>
                  {recipe.country && (
                    <span className="inline-flex min-w-0 items-center gap-0.5 truncate">
                      <Globe2 size={11} /> {countryName(recipe, lang)}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>

        {visible < filtered.length && (
          <Button variant="ghost" full className="mt-4" onClick={() => setVisible((value) => value + PAGE)}>
            {t("Показати ще ({n})", { n: filtered.length - visible })}
          </Button>
        )}
      </Container>
    </ScreenShell>
  );
}
