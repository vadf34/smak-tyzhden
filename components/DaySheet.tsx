"use client";

import { useState } from "react";
import { MEAL_EMOJI, MEAL_LABELS, RECIPE_MAP } from "@/lib/data";
import { formatNumber, localizedRecipeText, useI18n } from "@/lib/i18n";
import { findReplacement, money } from "@/lib/planner";
import type { Lang, PlanDay, PlannedMeal, Profile } from "@/lib/types";
import RecipeDetail from "./RecipeDetail";
import RecipeImage from "./RecipeImage";
import { Card, Modal } from "./ui";

function factorLabel(value: number, lang: Lang): string {
  return Number.isInteger(value) ? String(value) : formatNumber(value, lang, 1);
}

export default function DaySheet({
  day,
  profile,
  overrides,
  plannedRecipeIds,
  onReplace,
  onClose,
}: {
  day: PlanDay;
  profile: Profile;
  overrides: Record<string, string>;
  plannedRecipeIds?: string[];
  onReplace: (key: string, recipeId: string) => void;
  onClose: () => void;
}) {
  const { t, lang } = useI18n();
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const active: PlannedMeal | undefined = day.meals.find((m) => m.key === activeKey);
  const storeId = profile.stores[0] ?? "atb";

  if (active) {
    const recipe = RECIPE_MAP[active.recipeId];
    if (!recipe) return null;
    const exclude = (plannedRecipeIds ?? []).filter((id) => id !== recipe.id);
    const replacement = findReplacement(recipe, profile, overrides, exclude);

    return (
      <Modal onClose={onClose} title={t(MEAL_LABELS[active.meal])}>
        <RecipeDetail
          recipe={recipe}
          portions={active.portions}
          storeId={storeId}
          onBack={() => setActiveKey(null)}
          backLabel={t("До всіх страв дня")}
          replacement={replacement}
          onReplace={(recipeId) => onReplace(active.key, recipeId)}
        />
      </Modal>
    );
  }

  return (
    <Modal onClose={onClose} title={day.label}>
      <div className="space-y-3">
        <p className="text-xs font-semibold text-muted">
          {t("{n} страв • {n} порцій • {money}", { n: day.meals.length, m: factorLabel(day.portions, lang), money: money(day.cost, lang) })}
        </p>
        {day.meals.length === 0 && (
          <Card className="p-5 text-center text-sm text-muted">
            {t("На цей день не обрано жодної страви. Увімкніть прийоми їжі в налаштуваннях.")}
          </Card>
        )}
        {day.meals.map((meal) => {
          const recipe = RECIPE_MAP[meal.recipeId];
          if (!recipe) return null;
          return (
            <Card key={meal.key} onClick={() => setActiveKey(meal.key)} className="p-3">
              <div className="flex gap-3">
                <RecipeImage
                  src={recipe.image}
                  emoji={recipe.emoji}
                  name={localizedRecipeText(recipe, lang).name}
                  showName={false}
                  className="h-20 w-20 shrink-0 rounded-2xl"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-muted">
                    <span>{MEAL_EMOJI[meal.meal]}</span>
                    {t(MEAL_LABELS[meal.meal])}
                    {meal.scope === "personal" && (
                      <span className="rounded-pill bg-lilac px-2 py-0.5 text-[9px] text-[#6654A6]">{t("для вас")}</span>
                    )}
                  </div>
                  <p className="mt-1 truncate text-sm font-extrabold">{localizedRecipeText(recipe, lang).name}</p>
                  <p className="mt-1 text-[11px] text-muted">
                    {t("{n} хв • {n} порцій • {n} ккал", { n: recipe.time, m: factorLabel(meal.portions, lang), p: Math.round(recipe.nutrition.kcal) })}
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-accent-deep">{money(meal.cost, lang)}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </Modal>
  );
}
