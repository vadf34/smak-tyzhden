"use client";

import { Check, CircleCheck, ShoppingBasket, Store, TrendingDown } from "lucide-react";
import { PRODUCT_MAP, SHOPPING_CATEGORIES, STORES } from "@/lib/data";
import { productName, shoppingCategoryLabel, storeName, storeShort, useI18n } from "@/lib/i18n";
import { amountLabel, bestPrice, getStore, money, unitPriceLabel } from "@/lib/planner";
import type { Plan, Profile } from "@/lib/types";
import { Button, Card, Container, ScreenShell, TopBar } from "./ui";

export default function ShoppingScreen({
  plan,
  profile,
  checked,
  onToggle,
  onStoreChange,
  onBack,
}: {
  plan: Plan;
  profile: Profile;
  checked: string[];
  onToggle: (productId: string) => void;
  onStoreChange: (storeId: string) => void;
  onBack: () => void;
}) {
  const { t, lang } = useI18n();
  const checkedSet = new Set(checked);
  const checkedItems = plan.shopping.filter((item) => checkedSet.has(item.productId));
  const checkedCost = checkedItems.reduce((sum, item) => sum + item.cost, 0);
  const remaining = Math.max(plan.totalCost - checkedCost, 0);
  const progress = plan.itemCount > 0 ? (checkedItems.length / plan.itemCount) * 100 : 0;
  const storeId = profile.stores[0] ?? "atb";
  const store = getStore(storeId);

  return (
    <ScreenShell>
      <Container className="pt-5">
        <TopBar
          title={t("Список покупок")}
          subtitle={t("{store} • ціни орієнтовні", { store: storeName(store.id, lang) })}
          onBack={onBack}
        />

        <Card className="mb-4 p-4">
          <div className="mb-2 flex items-center gap-2">
            <Store size={15} className="text-accent" />
            <p className="text-xs font-bold uppercase tracking-wide text-muted">{t("Мережа для цін")}</p>
          </div>
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {STORES.map((item) => {
              const active = item.id === storeId;
              return (
                <button
                  key={item.id}
                  onClick={() => onStoreChange(item.id)}
                  className={`pressed flex min-h-[44px] shrink-0 items-center rounded-pill px-3 text-xs font-bold ${
                    active ? "bg-accent text-white" : "bg-canvas text-ink"
                  }`}
                  aria-pressed={active}
                >
                  {item.emoji} {storeShort(item.id, lang)}
                </button>
              );
            })}
          </div>
        </Card>

        <Card className="mb-5 p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-wide text-muted">{t("Зібрано")}</p>
              <p className="mt-1 text-[26px] font-extrabold leading-none">
                {checkedItems.length} <span className="text-base font-bold text-muted">{t("із {n}", { n: plan.itemCount })}</span>
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-[#2F7A55]">
              <ShoppingBasket size={23} />
            </div>
          </div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-pill bg-[#EEF0F3]">
            <div className="h-full rounded-pill bg-[#57B383] transition-all" style={{ width: `${progress}%` }} />
          </div>
          <p className="mt-3 text-xs font-semibold text-muted">{t("Відмічай, що вже є вдома")}</p>
          <div className="mt-3 flex items-center justify-between rounded-card bg-canvas px-4 py-3">
            <span className="text-xs font-bold text-muted">{t("Залишилось купити")}</span>
            <span className="text-lg font-extrabold text-ink">{money(remaining, lang)}</span>
          </div>
        </Card>

        <div className="space-y-6">
          {SHOPPING_CATEGORIES.map((category) => {
            const items = plan.shopping.filter((item) => PRODUCT_MAP[item.productId]?.category === category);
            if (items.length === 0) return null;
            return (
              <section key={category}>
                <div className="mb-2 flex items-center justify-between px-1">
                  <h2 className="text-sm font-extrabold">{shoppingCategoryLabel(category, lang)}</h2>
                  <span className="text-[11px] font-bold text-muted">{t("{n} поз.", { n: items.length })}</span>
                </div>
                <Card className="overflow-hidden">
                  {items.map((item, index) => {
                    const product = PRODUCT_MAP[item.productId];
                    if (!product) return null;
                    const isChecked = checkedSet.has(item.productId);
                    const best = bestPrice(product);
                    const bestHere = best.store.id === storeId;
                    return (
                      <button
                        key={item.productId}
                        onClick={() => onToggle(item.productId)}
                        className={`flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors ${
                          index > 0 ? "border-t border-[#F2F3F5]" : ""
                        } ${isChecked ? "bg-[#FAFBFA]" : "bg-white"}`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 ${
                            isChecked ? "border-[#57B383] bg-[#57B383] text-white" : "border-[#D6D9DE] bg-white"
                          }`}
                        >
                          {isChecked && <Check size={14} strokeWidth={3} />}
                        </span>
                        <span className="text-xl">{product.emoji}</span>
                        <span className="min-w-0 flex-1">
                          <span className={`block truncate text-[13px] font-bold ${isChecked ? "text-muted line-through" : "text-ink"}`}>
                            {productName(product, lang)}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-muted">
                            {amountLabel(item.amount, product.unit, lang)} • {unitPriceLabel(product, storeId, lang)} • {storeName(store.id, lang)}
                          </span>
                          <span
                            className={`mt-1 inline-flex items-center gap-1 text-[10px] font-bold ${
                              bestHere ? "text-[#2F7A55]" : "text-accent-deep"
                            }`}
                          >
                            {bestHere ? (
                              <>
                                <Store size={11} /> {t("Найкраща ціна серед мереж")}
                              </>
                            ) : (
                              <>
                                <TrendingDown size={11} /> {t("Дешевше в {store}: {price}", { store: storeName(best.store.id, lang), price: unitPriceLabel(product, best.store.id, lang) })}
                              </>
                            )}
                          </span>
                        </span>
                        <span className={`text-right text-[13px] font-extrabold ${isChecked ? "text-muted line-through" : "text-ink"}`}>
                          {money(item.cost, lang)}
                        </span>
                      </button>
                    );
                  })}
                </Card>
              </section>
            );
          })}
        </div>

        <div className="mt-6">
          <Button full onClick={onBack}>
            <CircleCheck size={18} /> {t("Готово, до плану")}
          </Button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-[11px] text-muted">
            <Store size={13} /> {t("Ціни середні для обраної мережі, можуть відрізнятися в магазині")}
          </p>
        </div>
      </Container>
    </ScreenShell>
  );
}
