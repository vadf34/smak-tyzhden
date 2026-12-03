"use client";

import { BookOpen, CalendarDays, ChevronRight, RotateCcw, ShoppingBasket, SlidersHorizontal, Sparkles, Users } from "lucide-react";
import { MEAL_EMOJI, RECIPE_MAP, getStoreNameSafe } from "@/lib/viewHelpers";
import { RECIPES } from "@/lib/data";
import { formatNumber, localizedRecipeText, useI18n } from "@/lib/i18n";
import { budgetInfo, money, peopleFactor } from "@/lib/planner";
import type { Lang, Plan, Profile } from "@/lib/types";
import { Button, Card, Container, Ring, ScreenShell, TopBar } from "./ui";

function factorLabel(value: number, lang: Lang): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1).replace(".", lang === "en" ? "." : ",");
}

export default function PlanScreen({
  profile,
  plan,
  onOpenShopping,
  onOpenCatalog,
  onOpenSettings,
  onSelectDay,
  onReset,
}: {
  profile: Profile;
  plan: Plan;
  onOpenShopping: () => void;
  onOpenCatalog: () => void;
  onOpenSettings: () => void;
  onSelectDay: (index: number) => void;
  onReset: () => void;
}) {
  const { t, lang } = useI18n();
  const store = getStoreNameSafe(profile.stores[0], lang);
  const status = budgetInfo(profile, lang);
  const left = profile.budget - plan.totalCost;
  const progress = Math.min((plan.totalCost / profile.budget) * 100, 100);

  return (
    <ScreenShell>
      <Container className="pt-5">
        <TopBar
          title={t("Твій план харчування")}
          subtitle={t("Тиждень • {store} • {n} ос.", { store, n: factorLabel(peopleFactor(profile), lang) })}
          right={
            <div className="flex items-center gap-2">
              <button
                onClick={onReset}
                className="pressed flex h-12 w-12 items-center justify-center rounded-card bg-white text-muted shadow-card"
                aria-label={t("Перезапустити всі етапи")}
                title={t("Перезапустити всі етапи")}
              >
                <RotateCcw size={18} />
              </button>
              <button
                onClick={onOpenSettings}
                className="pressed flex h-12 w-12 items-center justify-center rounded-card bg-white text-ink shadow-card"
                aria-label={t("Налаштування")}
              >
                <SlidersHorizontal size={19} />
              </button>
            </div>
          }
        />

        <Button full onClick={onOpenShopping} className="mb-3 py-4 text-base">
          <ShoppingBasket size={20} /> {t("Відкрити список покупок ({n})", { n: plan.itemCount })}
        </Button>

        <Card onClick={onOpenCatalog} className="mb-4 flex items-center gap-3 p-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-lilac text-[#6654A6]">
            <BookOpen size={20} />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-extrabold text-ink">{t("Усі рецепти")}</span>
            <span className="mt-0.5 block text-[11px] text-muted">
              {t("{n} страв з усього світу • фото, кроки, ціни", { n: RECIPES.length })}
            </span>
          </span>
          <ChevronRight size={18} className="shrink-0 text-muted" />
        </Card>

        <div className="mb-4 grid grid-cols-1 gap-3">
          <Card className="p-5">
            <Ring
              value={plan.avgDailyKcal}
              target={plan.targetDailyKcal}
              label={`${formatNumber(plan.avgDailyKcal / 1000, lang, 1)}к`}
              sublabel={t("На сім’ю щодня • {n}% від норми", { n: Math.round((plan.avgDailyKcal / plan.targetDailyKcal) * 100) })}
            />
          </Card>

          <Card className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-muted">{t("Вартість плану")}</p>
                <p className="mt-1 text-[30px] font-extrabold leading-none text-ink">{money(plan.totalCost, lang)}</p>
                <p className="mt-2 text-xs text-muted">{t("з бюджету {money}", { money: money(profile.budget, lang) })}</p>
              </div>
              <span className="rounded-pill bg-accent-soft px-3 py-1.5 text-[11px] font-extrabold text-accent-deep">
                {status.label}
              </span>
            </div>
            <div className="mt-4 h-2.5 overflow-hidden rounded-pill bg-[#EEF0F3]">
              <div className="h-full rounded-pill bg-accent transition-all duration-500" style={{ width: `${progress}%` }} />
            </div>
            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="font-semibold text-muted">
                {t("≈ {money} / людину", { money: money(plan.perPersonCost, lang) })}
              </span>
              <span className={`font-extrabold ${left >= 0 ? "text-[#2F7A55]" : "text-[#C0444C]"}`}>
                {left >= 0 ? t("Залишається {money}", { money: money(left, lang) }) : t("Перевищення {money}", { money: money(-left, lang) })}
              </span>
            </div>
          </Card>
        </div>

        <div className="mb-3 flex items-center gap-2 text-sm font-extrabold">
          <CalendarDays size={17} className="text-accent" /> {t("Розклад на тиждень")}
        </div>

        <div className="no-scrollbar -mx-4 mb-4 flex gap-2 overflow-x-auto px-4 pb-1">
          {plan.days.map((day) => (
            <button
              key={day.index}
              onClick={() => document.getElementById(`day-${day.index}`)?.scrollIntoView({ behavior: "smooth", block: "center" })}
              className="pressed flex min-h-[44px] shrink-0 items-center rounded-pill bg-white px-4 text-xs font-extrabold text-ink shadow-card"
            >
              {day.short}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {plan.days.map((day) => (
            <Card key={day.index} id={`day-${day.index}`} onClick={() => onSelectDay(day.index)} className="p-4">
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-butter text-sm font-extrabold text-accent-deep">
                    {day.short}
                  </span>
                  <div>
                    <p className="text-sm font-extrabold">{day.label}</p>
                    <p className="mt-0.5 text-[11px] text-muted">{t("{n} страв • {n} порцій", { n: day.meals.length, m: factorLabel(day.portions, lang) })}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-extrabold">{money(day.cost, lang)}</p>
                  <p className="mt-0.5 text-[11px] text-muted">{t("{money}/порція", { money: money(day.avgPortionCost, lang) })}</p>
                </div>
              </div>

              <div className="space-y-1.5 border-t border-[#F2F3F5] pt-3">
                {day.meals.length === 0 && <p className="text-xs text-muted">{t("Немає страв на цей день")}</p>}
                {day.meals.map((meal) => {
                  const recipe = RECIPE_MAP[meal.recipeId];
                  return (
                    <div key={meal.key} className="flex items-center gap-2 text-xs">
                      <span>{MEAL_EMOJI[meal.meal]}</span>
                      <span className="min-w-0 flex-1 truncate font-semibold text-ink">{recipe ? localizedRecipeText(recipe, lang).name : null}</span>
                      {meal.scope === "personal" && (
                        <span className="rounded-pill bg-lilac px-2 py-0.5 text-[9px] font-bold text-[#6654A6]">{t("для вас")}</span>
                      )}
                      <span className="font-bold text-muted">{money(meal.cost, lang)}</span>
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 flex items-center justify-end gap-1 text-xs font-bold text-accent-deep">
                {t("Детальніше")} <ChevronRight size={14} />
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-6 flex items-center gap-3 rounded-card bg-mint p-4">
          <Users size={18} className="shrink-0 text-[#2F7A55]" />
          <p className="text-xs font-semibold leading-snug text-[#2F7A55]">
            {t("Спільні страви готуються один раз на {n} порцій — так ми економимо час і гроші.", { n: factorLabel(plan.peopleFactor, lang) })}
          </p>
          <Sparkles size={16} className="ml-auto shrink-0 text-[#2F7A55]" />
        </div>
      </Container>
    </ScreenShell>
  );
}
