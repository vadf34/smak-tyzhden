"use client";

import { useState } from "react";
import { MEAL_EMOJI, MEAL_LABELS, RECIPE_MAP } from "@/lib/data";
import { findReplacement, money } from "@/lib/planner";
import type { PlanDay, PlannedMeal, Profile } from "@/lib/types";
import RecipeDetail from "./RecipeDetail";
import RecipeImage from "./RecipeImage";
import { Card, Modal } from "./ui";

function factorLabel(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(".", ",");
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
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const active: PlannedMeal | undefined = day.meals.find((m) => m.key === activeKey);
  const storeId = profile.stores[0] ?? "atb";

  if (active) {
    const recipe = RECIPE_MAP[active.recipeId];
    if (!recipe) return null;
    const exclude = (plannedRecipeIds ?? []).filter((id) => id !== recipe.id);
    const replacement = findReplacement(recipe, profile, overrides, exclude);

    return (
      <Modal onClose={onClose} title={MEAL_LABELS[active.meal]}>
        <RecipeDetail
          recipe={recipe}
          portions={active.portions}
          storeId={storeId}
          onBack={() => setActiveKey(null)}
          backLabel="До всіх страв дня"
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
          {day.meals.length} страв • {factorLabel(day.portions)} порцій • {money(day.cost)}
        </p>
        {day.meals.length === 0 && (
          <Card className="p-5 text-center text-sm text-muted">
            На цей день не обрано жодної страви. Увімкніть прийоми їжі в налаштуваннях.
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
                  name={recipe.name}
                  showName={false}
                  className="h-20 w-20 shrink-0 rounded-2xl"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wide text-muted">
                    <span>{MEAL_EMOJI[meal.meal]}</span>
                    {MEAL_LABELS[meal.meal]}
                    {meal.scope === "personal" && (
                      <span className="rounded-pill bg-lilac px-2 py-0.5 text-[9px] text-[#6654A6]">для вас</span>
                    )}
                  </div>
                  <p className="mt-1 truncate text-sm font-extrabold">{recipe.name}</p>
                  <p className="mt-1 text-[11px] text-muted">
                    {recipe.time} хв • {factorLabel(meal.portions)} порцій • {Math.round(recipe.nutrition.kcal)} ккал
                  </p>
                  <p className="mt-1 text-xs font-extrabold text-accent-deep">{money(meal.cost)}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </Modal>
  );
}
