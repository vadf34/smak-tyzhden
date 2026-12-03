"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  Ban,
  Check,
  ChefHat,
  ChevronRight,
  CookingPot,
  Plus,
  ShieldAlert,
  Sparkles,
  Store,
  Users,
  UtensilsCrossed,
  Wallet,
  X,
} from "lucide-react";
import { ALLERGENS, EQUIPMENT, STOP_TAGS, STORES } from "@/lib/data";
import {
  LANGS,
  allergenName,
  equipmentName,
  familyLabels,
  formatMoney,
  formatNumber,
  localeOf,
  mealLabels,
  stopTagLabel,
  storeDescription,
  storeShort,
  useI18n,
} from "@/lib/i18n";
import { budgetInfo, peopleFactor } from "@/lib/planner";
import type { MealType, Profile } from "@/lib/types";
import {
  Button,
  Card,
  Checkbox,
  Container,
  Counter,
  InfoPlate,
  ProgressBar,
  ScreenShell,
  SectionTitle,
  Toggle,
} from "./ui";

const STEP_META = [
  { title: "Де купуємо продукти?", subtitle: "Оберіть магазини — ціни беремо саме звідти", icon: Store },
  { title: "Хто буде їсти?", subtitle: "Порції залежать від віку дітей", icon: Users },
  { title: "Скільки прийомів їжі?", subtitle: "Розділіть страви для себе та для всієї сім’ї", icon: UtensilsCrossed },
  { title: "Бюджет на тиждень", subtitle: "Перерахуємо кошик під вашу суму", icon: Wallet },
  { title: "Чи є алергії?", subtitle: "Приберемо небезпечні продукти з меню", icon: ShieldAlert },
  { title: "Що не готуємо?", subtitle: "Додайте продукти, які не хочете бачити", icon: Ban },
  { title: "Що є на кухні?", subtitle: "Підберемо рецепти під вашу техніку", icon: CookingPot },
];

const MEALS: { id: MealType; label: string; familyLabel: string; emoji: string }[] = [
  { id: "breakfast", label: "Сніданок", familyLabel: "Спільні сніданки", emoji: "🌅" },
  { id: "lunch", label: "Обід", familyLabel: "Спільні обіди", emoji: "☀️" },
  { id: "dinner", label: "Вечеря", familyLabel: "Спільні вечері", emoji: "🌙" },
];

function factorLabel(value: number, lang: "uk" | "en" | "ru"): string {
  return Number.isInteger(value) ? String(value) : formatNumber(value, lang, 1);
}

export default function Onboarding({ initial, onFinish }: { initial: Profile; onFinish: (profile: Profile) => void }) {
  const { t, lang, setLang } = useI18n();
  const MEAL_NAMES = mealLabels(lang);
  const FAMILY_NAMES = familyLabels(lang);
  const [step, setStep] = useState(0);
  const [draft, setDraft] = useState<Profile>(initial);
  const [customStop, setCustomStop] = useState("");

  const meta = STEP_META[step];
  const Icon = meta.icon;
  const factor = useMemo(() => peopleFactor(draft), [draft]);
  const info = useMemo(() => budgetInfo(draft, lang), [draft, lang]);
  const selectedSlots =
    Object.values(draft.meals.personal).filter(Boolean).length +
    Object.values(draft.meals.family).filter(Boolean).length;

  const canNext =
    (step === 0 && draft.stores.length > 0) ||
    (step === 2 && selectedSlots > 0) ||
    (step === 6 && draft.equipment.length > 0) ||
    ![0, 2, 6].includes(step);

  const toggleInArray = (key: "stores" | "allergies" | "stopProducts" | "equipment", value: string) => {
    setDraft((prev) => ({
      ...prev,
      [key]: prev[key].includes(value) ? prev[key].filter((v) => v !== value) : [...prev[key], value],
    }));
  };

  const addCustomStop = () => {
    const value = customStop.trim();
    if (!value) return;
    setDraft((prev) => ({ ...prev, stopProducts: [...prev.stopProducts, value] }));
    setCustomStop("");
  };

  const next = () => {
    if (step < 6) setStep((s) => s + 1);
    else onFinish(draft);
  };

  return (
    <ScreenShell>
      <Container className="pt-5">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-white shadow-float">
              <ChefHat size={19} />
            </div>
            <div>
              <p className="text-[15px] font-extrabold leading-none">{t("Смак тижня")}</p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-muted">{t("план під бюджет")}</p>
            </div>
          </div>
          <span className="rounded-pill bg-white px-3 py-1.5 text-xs font-bold text-muted shadow-card">
            {step + 1} / 7
          </span>
        </div>
        <div className="mt-3 flex gap-1.5">
          {LANGS.map((item) => (
            <button
              key={item.id}
              onClick={() => setLang(item.id)}
              className={`pressed min-h-[36px] flex-1 rounded-pill px-2 text-[11px] font-bold ${
                lang === item.id ? "bg-ink text-white" : "bg-white text-muted shadow-card"
              }`}
              aria-pressed={lang === item.id}
            >
              {item.short}
            </button>
          ))}
        </div>
        <div className="mt-3">
          <ProgressBar step={step + 1} />
        </div>

        <div key={step} className="animate-fade-up pt-7">
          <div className="mb-6 flex items-start gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent-deep">
              <Icon size={22} />
            </div>
            <div>
              <h1 className="text-[25px] font-extrabold leading-tight tracking-tight">{t(meta.title)}</h1>
              <p className="mt-1 text-sm text-muted">{t(meta.subtitle)}</p>
            </div>
          </div>

          {step === 0 && (
            <div className="grid grid-cols-2 gap-3">
              {STORES.map((store) => {
                const active = draft.stores.includes(store.id);
                return (
                  <Card key={store.id} onClick={() => toggleInArray("stores", store.id)} className={`p-4 ${active ? "ring-2 ring-accent" : ""}`}>
                    <div className="mb-3 flex items-start justify-between">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-2xl text-xl"
                        style={{ backgroundColor: `${store.color}1A` }}
                      >
                        {store.emoji}
                      </div>
                      {active && <Check size={18} className="check-pop text-accent" />}
                    </div>
                    <p className="text-sm font-extrabold">{storeShort(store.id, lang)}</p>
                    <p className="mt-1 text-[11px] leading-snug text-muted">{storeDescription(store.id, lang)}</p>
                  </Card>
                );
              })}
              <div className="col-span-2">
                <InfoPlate tone="mint">
                  {t("Перший обраний магазин — головний для розрахунку цін.")}
                </InfoPlate>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-5">
              <Card className="p-5">
                <SectionTitle hint={t("Одна порція — це приблизно 2000 ккал на день")}>{t("Дорослі")}</SectionTitle>
                <Counter value={draft.adults} onChange={(adults) => setDraft((p) => ({ ...p, adults }))} />
              </Card>

              <Card className="p-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[15px] font-extrabold">{t("Є діти?")}</p>
                    <p className="mt-0.5 text-xs text-muted">{t("Врахуємо вік і менші порції")}</p>
                  </div>
                  <Toggle
                    value={draft.children.length > 0}
                    onChange={(on) =>
                      setDraft((p) => ({
                        ...p,
                        children: on ? (p.children.length ? p.children : [{ id: "child-1", age: 7 }]) : [],
                      }))
                    }
                  />
                </div>

                {draft.children.length > 0 && (
                  <div className="mt-5 space-y-3">
                    {draft.children.map((child, index) => (
                      <div key={child.id} className="flex items-center gap-3 rounded-card bg-canvas p-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-butter text-lg">🧒</span>
                        <div className="flex-1">
                          <p className="text-sm font-bold">{t("Дитина {n}", { n: index + 1 })}</p>
                          <div className="mt-1 flex items-center gap-2">
                            <select
                              value={child.age}
                              onChange={(event) =>
                                setDraft((p) => ({
                                  ...p,
                                  children: p.children.map((c) =>
                                    c.id === child.id ? { ...c, age: Number(event.target.value) } : c,
                                  ),
                                }))
                              }
                              className="rounded-pill bg-white px-3 py-1.5 text-xs font-bold text-ink outline-none"
                              aria-label={t("Вік дитини {n}", { n: index + 1 })}
                            >
                              {Array.from({ length: 18 }).map((_, age) => (
                                <option key={age + 1} value={age + 1}>
                                  {age + 1} {t(age === 0 ? "рік" : age < 5 ? "роки" : "років")}
                                </option>
                              ))}
                            </select>
                            <span className="text-[11px] text-muted">~{t("{n}% порції", { n: Math.round(peopleFactor({ ...draft, adults: 0, children: [child] }) * 100) })}</span>
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            setDraft((p) => ({ ...p, children: p.children.filter((c) => c.id !== child.id) }))
                          }
                          className="pressed flex h-10 w-10 items-center justify-center rounded-full bg-white text-muted"
                          aria-label={t("Видалити дитину")}
                        >
                          <X size={15} />
                        </button>
                      </div>
                    ))}
                    <Button
                      variant="soft"
                      full
                      onClick={() =>
                        setDraft((p) => ({
                          ...p,
                          children: [...p.children, { id: `child-${Date.now()}`, age: 5 }],
                        }))
                      }
                    >
                      <Plus size={17} /> {t("Додати дитину")}
                    </Button>
                  </div>
                )}
              </Card>
              <InfoPlate>
                {t("Готуємо на {n} людей. Спільні страви — {n} порцій за одне приготування.", { n: factorLabel(factor, lang) })}
              </InfoPlate>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5">
              <Card className="p-5">
                <SectionTitle hint={t("Ваші особисті прийоми їжі")}>{t("Тільки для вас")}</SectionTitle>
                <div className="space-y-2">
                  {MEALS.map((meal) => (
                    <Checkbox
                      key={meal.id}
                      emoji={meal.emoji}
                      label={MEAL_NAMES[meal.id]}
                      hint={t("1 порція, готуємо окремо")}
                      checked={draft.meals.personal[meal.id]}
                      onChange={(next) =>
                        setDraft((p) => ({
                          ...p,
                          meals: { ...p.meals, personal: { ...p.meals.personal, [meal.id]: next } },
                        }))
                      }
                    />
                  ))}
                </div>
              </Card>
              <Card className="p-5">
                <SectionTitle hint={t("Готуємо одну страву на всю родину")}>{t("Для всієї сім’ї")}</SectionTitle>
                <div className="space-y-2">
                  {MEALS.map((meal) => (
                    <Checkbox
                      key={meal.id}
                      emoji={meal.emoji}
                      label={FAMILY_NAMES[meal.id]}
                      hint={t("{n} порцій за одне приготування", { n: factorLabel(factor, lang) })}
                      checked={draft.meals.family[meal.id]}
                      onChange={(next) =>
                        setDraft((p) => ({
                          ...p,
                          meals: { ...p.meals, family: { ...p.meals.family, [meal.id]: next } },
                        }))
                      }
                    />
                  ))}
                </div>
              </Card>
              <InfoPlate tone="lilac">
                {t("Особисті страви рахуються як 1 порція, спільні — як {n}. Так ми точно підрахуємо вагу продуктів і ціну.", { n: factorLabel(factor, lang) })}
              </InfoPlate>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5">
              <Card className="p-6 text-center">
                <p className="text-[44px] font-extrabold leading-none tracking-tight text-ink">
                  {formatNumber(draft.budget, lang)} ₴
                </p>
                <p className="mt-3 text-sm text-muted">
                  {t("≈ {n} ₴ на людину на тиждень", { n: formatNumber(Math.round(draft.budget / factor), lang) })}
                </p>
                <div className="mt-7 text-left">
                  <input
                    type="range"
                    min={1000}
                    max={15000}
                    step={250}
                    value={draft.budget}
                    onChange={(event) => setDraft((p) => ({ ...p, budget: Number(event.target.value) }))}
                    className="range-accent"
                    style={{ "--fill": `${((draft.budget - 1000) / 14000) * 100}%` } as React.CSSProperties}
                    aria-label={t("Бюджет на тиждень")}
                  />
                  <div className="mt-2 flex justify-between text-[11px] font-semibold text-muted">
                    <span>{formatMoney(1000, lang)}</span>
                    <span>{formatMoney(15000, lang)}</span>
                  </div>
                </div>
              </Card>
              <Card className={`p-5 ${info.id === "reserve" ? "bg-rose" : info.id === "optimal" ? "bg-mint" : "bg-butter"}`}>
                <div className="flex items-center gap-2">
                  <Sparkles size={18} />
                  <p className="text-base font-extrabold">{info.label}</p>
                </div>
                <p className="mt-2 text-[13px] font-medium leading-snug opacity-80">{info.hint}</p>
              </Card>
              <InfoPlate tone="mint">{t("Зміна бюджету автоматично перерахує страви, вагу інгредієнтів та кошик.")}</InfoPlate>
            </div>
          )}

          {step === 4 && (
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setDraft((p) => ({ ...p, allergies: [] }))}
                className={`pressed col-span-3 flex items-center gap-3 rounded-card p-4 text-left ${
                  draft.allergies.length === 0 ? "bg-mint ring-2 ring-[#4BA97A]" : "bg-white shadow-card"
                }`}
              >
                <span className="text-2xl">✅</span>
                <span className="text-sm font-extrabold">{t("Немає алергій")}</span>
                {draft.allergies.length === 0 && <Check size={18} className="ml-auto text-[#2F7A55]" />}
              </button>
              {ALLERGENS.map((item) => {
                const active = draft.allergies.includes(item.id);
                return (
                  <button
                    key={item.id}
                    onClick={() => toggleInArray("allergies", item.id)}
                    className={`pressed flex min-h-[96px] flex-col items-center justify-center gap-1.5 rounded-card p-3 text-center ${
                      active ? "bg-accent-soft ring-2 ring-accent" : "card-surface"
                    }`}
                  >
                    <span className="text-2xl">{item.emoji}</span>
                    <span className="text-[11px] font-bold leading-tight">{allergenName(item.id, lang)}</span>
                  </button>
                );
              })}
            </div>
          )}

          {step === 5 && (
            <div className="space-y-4">
              <Card className="p-4">
                <div className="flex gap-2">
                  <input
                    value={customStop}
                    onChange={(event) => setCustomStop(event.target.value)}
                    onKeyDown={(event) => event.key === "Enter" && addCustomStop()}
                    placeholder={t("Наприклад, селера")}
                    className="min-w-0 flex-1 rounded-card bg-canvas px-4 py-3 text-sm outline-none placeholder:text-muted focus:ring-2 focus:ring-accent"
                  />
                  <Button onClick={addCustomStop} variant="primary" className="min-h-[48px] px-4">
                    <Plus size={18} />
                  </Button>
                </div>
              </Card>

              <div>
                <SectionTitle hint={t("Натисніть, щоб додати")}>{t("Швидкий вибір")}</SectionTitle>
                <div className="flex flex-wrap gap-2">
                  {STOP_TAGS.map((tag) => (
                    <button
                      key={tag.id}
                      onClick={() => toggleInArray("stopProducts", tag.id)}
                      className={`pressed flex min-h-[44px] items-center rounded-pill px-3.5 text-xs font-bold ${
                        draft.stopProducts.includes(tag.id)
                          ? "bg-accent text-white"
                          : "bg-white text-ink shadow-card"
                      }`}
                    >
                      {tag.emoji} {stopTagLabel(tag.id, lang)}
                    </button>
                  ))}
                </div>
              </div>

              {draft.stopProducts.length > 0 && (
                <div>
                  <SectionTitle hint={t("Натисніть ×, щоб прибрати")}>{t("Обрані продукти")}</SectionTitle>
                  <div className="flex flex-wrap gap-2">
                    {draft.stopProducts.map((value) => {
                      const tag = STOP_TAGS.find((t) => t.id === value);
                      return (
                        <span key={value} className="inline-flex items-center gap-1.5 rounded-pill bg-rose px-3 py-2 text-xs font-bold text-[#A9444A]">
                          {tag?.emoji ?? "🚫"} {tag ? stopTagLabel(tag.id, lang) : value}
                          <button onClick={() => toggleInArray("stopProducts", value)} aria-label={t("Видалити {value}", { value: tag ? stopTagLabel(tag.id, lang) : value })}>
                            <X size={13} />
                          </button>
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {step === 6 && (
            <div className="grid grid-cols-2 gap-3">
              {EQUIPMENT.map((item) => {
                const active = draft.equipment.includes(item.id);
                return (
                  <Card
                    key={item.id}
                    onClick={() => toggleInArray("equipment", item.id)}
                    className={`p-4 ${active ? "ring-2 ring-accent" : ""}`}
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-2xl">{item.emoji}</span>
                      {active && <Check size={17} className="check-pop text-accent" />}
                    </div>
                    <p className="mt-3 text-sm font-extrabold">{equipmentName(item.id, lang)}</p>
                  </Card>
                );
              })}
              <div className="col-span-2">
                <InfoPlate tone="lilac">{t("Рецепти підбираються лише під обрану техніку.")}</InfoPlate>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 flex items-center gap-3">
          {step > 0 && (
            <Button variant="ghost" onClick={() => setStep((s) => s - 1)} className="px-4">
              <ArrowLeft size={17} />
            </Button>
          )}
          <Button full onClick={next} disabled={!canNext}>
            {step === 6 ? (
              <>
                <Sparkles size={18} /> {t("Зібрати раціон")}
              </>
            ) : (
              <>
                {t("Далі")} <ChevronRight size={18} />
              </>
            )}
          </Button>
        </div>
      </Container>
    </ScreenShell>
  );
}
