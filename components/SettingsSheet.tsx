"use client";

import { Languages, RefreshCw, SlidersHorizontal, Users, Wallet } from "lucide-react";
import { CATALOG_SOURCE, RECIPES, STORES } from "@/lib/data";
import { LANGS, formatMoney, formatNumber, storeShort, useI18n } from "@/lib/i18n";
import { budgetInfo, money } from "@/lib/planner";
import type { Plan, Profile } from "@/lib/types";
import { Button, Card, Counter, InfoPlate, Modal, SectionTitle, Toggle } from "./ui";

export default function SettingsSheet({
  profile,
  plan,
  onChange,
  onOpenCatalog,
  onClose,
  onReset,
}: {
  profile: Profile;
  plan: Plan;
  onChange: (profile: Profile) => void;
  onOpenCatalog: () => void;
  onClose: () => void;
  onReset: () => void;
}) {
  const { t, lang, setLang } = useI18n();
  const info = budgetInfo(profile, lang);

  return (
    <Modal onClose={onClose} title={t("Налаштування плану")}>
      <div className="space-y-5">
        <Card className="p-5">
          <div className="mb-3 flex items-center gap-2">
            <Languages size={17} className="text-accent" />
            <SectionTitle hint={t("Мова інтерфейсу")}>{t("Мова")}</SectionTitle>
          </div>
          <div className="flex gap-2">
            {LANGS.map((item) => (
              <button
                key={item.id}
                onClick={() => setLang(item.id)}
                className={`pressed min-h-[44px] flex-1 rounded-pill px-2 text-xs font-bold ${
                  lang === item.id ? "bg-accent text-white" : "bg-canvas text-ink"
                }`}
                aria-pressed={lang === item.id}
              >
                {item.label}
              </button>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <div className="mb-3 flex items-center gap-2">
            <Wallet size={17} className="text-accent" />
            <SectionTitle>{t("Бюджет на тиждень")}</SectionTitle>
          </div>
          <p className="text-center text-[34px] font-extrabold leading-none">{formatNumber(profile.budget, lang)} ₴</p>
          <p className="mt-2 text-center text-xs text-muted">
            {t("≈ {n} ₴ на людину", { n: formatNumber(Math.round(profile.budget / Math.max(plan.peopleFactor, 0.5)), lang) })}
          </p>
          <input
            type="range"
            min={1000}
            max={15000}
            step={250}
            value={profile.budget}
            onChange={(event) => onChange({ ...profile, budget: Number(event.target.value) })}
            className="range-accent mt-5"
            style={{ "--fill": `${((profile.budget - 1000) / 14000) * 100}%` } as React.CSSProperties}
            aria-label={t("Бюджет на тиждень")}
          />
          <div className="mt-2 flex justify-between text-[10px] font-semibold text-muted">
            <span>{formatMoney(1000, lang)}</span>
            <span>{formatMoney(15000, lang)}</span>
          </div>
          <div className="mt-4 rounded-card bg-accent-soft px-3 py-2.5 text-xs font-bold text-accent-deep">
            {info.label}: {info.hint}
          </div>
        </Card>

        <Card className="p-5">
          <div className="mb-3 flex items-center gap-2">
            <Users size={17} className="text-accent" />
            <SectionTitle>{t("Склад сім’ї")}</SectionTitle>
          </div>
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-bold">{t("Дорослі")}</p>
              <p className="text-[11px] text-muted">{t("Повна порція")}</p>
            </div>
            <Counter value={profile.adults} onChange={(adults) => onChange({ ...profile, adults })} />
          </div>
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#F2F3F5] pt-4">
            <div>
              <p className="text-sm font-bold">{t("Діти")}</p>
              <p className="text-[11px] text-muted">{t("Менші порції за віком")}</p>
            </div>
            <Toggle
              value={profile.children.length > 0}
              onChange={(on) =>
                onChange({
                  ...profile,
                  children: on ? (profile.children.length ? profile.children : [{ id: "child-1", age: 7 }]) : [],
                })
              }
            />
          </div>
          {profile.children.map((child, index) => (
            <div key={child.id} className="mt-3 flex items-center gap-2 rounded-card bg-canvas p-3">
              <span className="text-lg">🧒</span>
              <span className="flex-1 text-xs font-bold">{t("Дитина {n}", { n: index + 1 })}</span>
              <select
                value={child.age}
                onChange={(event) =>
                  onChange({
                    ...profile,
                    children: profile.children.map((c) =>
                      c.id === child.id ? { ...c, age: Number(event.target.value) } : c,
                    ),
                  })
                }
                className="rounded-pill bg-white px-3 py-1.5 text-xs font-bold outline-none"
              >
                {Array.from({ length: 18 }).map((_, age) => (
                  <option key={age + 1} value={age + 1}>
                    {t("{n} р.", { n: age + 1 })}
                  </option>
                ))}
              </select>
            </div>
          ))}
          {profile.children.length > 0 && (
            <Button
              variant="soft"
              full
              className="mt-3 min-h-[44px]"
              onClick={() =>
                onChange({
                  ...profile,
                  children: [...profile.children, { id: `child-${Date.now()}`, age: 5 }],
                })
              }
            >
              {t("+ Додати дитину")}
            </Button>
          )}
        </Card>

        <Card className="p-5">
          <SectionTitle hint={t("Перерахунок цін відбудеться одразу")}>{t("Головний магазин")}</SectionTitle>
          <div className="flex flex-wrap gap-2">
            {STORES.map((store) => {
              const active = profile.stores[0] === store.id;
              return (
                <button
                  key={store.id}
                  onClick={() => onChange({ ...profile, stores: [store.id, ...profile.stores.filter((s) => s !== store.id)] })}
                  className={`pressed flex min-h-[44px] items-center rounded-pill px-3 text-xs font-bold ${
                    active ? "bg-accent text-white" : "bg-canvas text-ink"
                  }`}
                >
                  {store.emoji} {storeShort(store.id, lang)}
                </button>
              );
            })}
          </div>
        </Card>

        <InfoPlate tone="mint">
          <span className="inline-flex items-center gap-1.5">
            <RefreshCw size={14} /> {t("Перераховано автоматично: кошик {money}, {n} позицій.", { money: money(plan.totalCost, lang), n: plan.itemCount })}
          </span>
        </InfoPlate>

        <Button full variant="ghost" onClick={onOpenCatalog}>
          📖 {t("Переглянути всі {n} рецептів", { n: RECIPES.length })}
        </Button>

        <Button full onClick={onClose}>
          {t("Зберегти й закрити")}
        </Button>
        <Button
          full
          variant="ghost"
          className="min-h-[44px] border-[#FFD8C1] text-accent-deep"
          onClick={onReset}
        >
          <RefreshCw size={16} /> {t("Перезапустити всі етапи")}
        </Button>
        <p className="flex items-center justify-center gap-1.5 text-center text-[11px] text-muted">
          <SlidersHorizontal size={13} /> {t("Зміни зберігаються в цьому пристрої")}
        </p>
        <p className="text-center text-[11px] text-muted">
          {t("Каталог: {n} страв • джерело: {source}", { n: RECIPES.length, source: CATALOG_SOURCE })}
        </p>
      </div>
    </Modal>
  );
}
