"use client";

import { ArrowLeft, Clock3, Flame, Globe2, RefreshCw, Users } from "lucide-react";
import { MEAL_LABELS, PRODUCT_MAP } from "@/lib/data";
import { allergenLabel, categoryLabel, countryName, localizedRecipeText, productName, storeShort, useI18n } from "@/lib/i18n";
import { amountLabel, ingredientCost, money, recipeCost } from "@/lib/planner";
import type { Lang, Recipe } from "@/lib/types";
import RecipeImage from "./RecipeImage";
import { Button } from "./ui";

function factorLabel(value: number, lang: Lang): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(".", lang === "en" ? "." : ",");
}

export const ALLERGEN_LABELS: Record<string, string> = {
  gluten: "глютен",
  milk: "молоко",
  eggs: "яйця",
  fish: "риба",
  seafood: "морепродукти",
  soy: "соя",
  nuts: "горіхи",
  peanut: "арахіс",
  sesame: "кунжут",
  honey: "мед",
  citrus: "цитрусові",
};

export default function RecipeDetail({
  recipe,
  portions = 1,
  storeId,
  onBack,
  backLabel,
  onReplace,
  replacement,
  showCost = true,
}: {
  recipe: Recipe;
  portions?: number;
  storeId: string;
  onBack?: () => void;
  backLabel?: string;
  onReplace?: (recipeId: string) => void;
  replacement?: Recipe;
  showCost?: boolean;
}) {
  const { t, lang } = useI18n();
  const text = localizedRecipeText(recipe, lang);
  const nutrition = [
    { label: t("Ккал"), value: Math.round(recipe.nutrition.kcal * portions), emoji: "🔥" },
    { label: t("Білки"), value: Math.round(recipe.nutrition.protein * portions), emoji: "💪" },
    { label: t("Жири"), value: Math.round(recipe.nutrition.fat * portions), emoji: "🥑" },
    { label: t("Вуглеводи"), value: Math.round(recipe.nutrition.carbs * portions), emoji: "🌾" },
  ];
  const allergens = [...new Set(recipe.allergens)].map((id) => allergenLabel(id, lang));
  const shownBackLabel = backLabel ?? t("Назад");

  return (
    <div className="animate-fade-up">
      {onBack && (
        <button onClick={onBack} className="pressed -ml-2 mb-3 inline-flex min-h-[44px] items-center gap-1 rounded-pill px-2 text-xs font-bold text-muted">
          <ArrowLeft size={14} /> {shownBackLabel}
        </button>
      )}
      <div className="relative">
        <RecipeImage
          src={recipe.image}
          emoji={recipe.emoji}
          name={text.name}
          className="h-44 w-full rounded-card"
        />
        {recipe.image && recipe.photoAuthor && (
          <span className="absolute bottom-2 right-2 rounded-pill bg-black/45 px-2 py-0.5 text-[9px] font-semibold text-white/90">
            {recipe.photoAuthor}
            {recipe.photoLicense ? ` · ${recipe.photoLicense}` : ""}
          </span>
        )}
      </div>
      <h3 className="mt-4 text-xl font-extrabold leading-tight">{text.name}</h3>
      <p className="mt-1.5 text-[13px] leading-snug text-muted">{text.description}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1 rounded-pill bg-canvas px-3 py-1.5 text-[11px] font-bold">
          <Clock3 size={13} /> {t("{n} хв", { n: recipe.time })}
        </span>
        <span className="inline-flex items-center gap-1 rounded-pill bg-canvas px-3 py-1.5 text-[11px] font-bold">
          <Users size={13} /> {factorLabel(portions, lang)} {t("порц.")}
        </span>
        {recipe.country && (
          <span className="inline-flex items-center gap-1 rounded-pill bg-sky px-3 py-1.5 text-[11px] font-bold text-[#2E6B99]">
            <Globe2 size={13} /> {countryName(recipe, lang)}
          </span>
        )}
        {recipe.category && (
          <span className="inline-flex items-center gap-1 rounded-pill bg-lilac px-3 py-1.5 text-[11px] font-bold text-[#6654A6]">
            {categoryLabel(recipe.category, lang) || t(MEAL_LABELS[recipe.meal])}
          </span>
        )}
        {showCost && (
          <span className="inline-flex items-center gap-1 rounded-pill bg-accent-soft px-3 py-1.5 text-[11px] font-bold text-accent-deep">
            <Flame size={13} /> {money(recipeCost(recipe, storeId, portions), lang)}
          </span>
        )}
        {showCost && (
          <span className="rounded-pill bg-mint px-3 py-1.5 text-[11px] font-bold text-[#2F7A55]">
            {storeShort(storeId, lang)}
          </span>
        )}
      </div>

      <div className="mt-5 grid grid-cols-4 gap-2">
        {nutrition.map((item) => (
          <div key={item.label} className="rounded-card bg-canvas px-1 py-2.5 text-center">
            <span className="text-lg">{item.emoji}</span>
            <p className="mt-1 text-sm font-extrabold tabular-nums">{item.value}</p>
            <p className="text-[9px] font-semibold leading-tight tracking-tight text-muted">{item.label}</p>
          </div>
        ))}
      </div>

      {allergens.length > 0 && (
        <p className="mt-3 rounded-card bg-rose px-3 py-2 text-[11px] font-semibold text-[#A03A44]">
          {t("Алергени: {list}", { list: allergens.join(", ") })}
        </p>
      )}

      <h4 className="mt-6 text-sm font-extrabold">{t("Інгредієнти")}</h4>
      <div className="mt-2 space-y-1.5">
        {recipe.ingredients.map((ing) => {
          const product = PRODUCT_MAP[ing.productId];
          if (!product) return null;
          const amount = ing.grams * portions;
          return (
            <div key={ing.productId} className="flex items-center gap-3 rounded-xl bg-canvas px-3 py-2.5">
              <span className="text-lg">{product.emoji}</span>
              <span className="min-w-0 flex-1 truncate text-[13px] font-semibold">{productName(product, lang)}</span>
              <span className="text-xs font-bold text-muted">{amountLabel(amount, product.unit, lang)}</span>
              {showCost && (
                <span className="w-[62px] text-right text-xs font-extrabold">
                  {money(ingredientCost(ing.productId, amount, storeId), lang)}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <h4 className="mt-6 text-sm font-extrabold">{t("Приготування")}</h4>
      <ol className="mt-2 space-y-2.5">
        {text.steps.map((step, index) => (
          <li key={`${index}-${step.slice(0, 24)}`} className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-[11px] font-extrabold text-accent-deep">
              {index + 1}
            </span>
            <p className="pt-0.5 text-[13px] leading-snug text-ink">{step}</p>
          </li>
        ))}
      </ol>

      {onReplace && (
        <Button
          variant="soft"
          full
          className="mt-7"
          onClick={() => replacement && onReplace(replacement.id)}
          disabled={!replacement}
        >
          <RefreshCw size={17} />{" "}
          {replacement
            ? t("Замінити на «{name}»", { name: localizedRecipeText(replacement, lang).name })
            : t("Немає альтернативи за ваших обмежень")}
        </Button>
      )}
    </div>
  );
}
