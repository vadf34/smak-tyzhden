"use client";

import { useEffect, useState } from "react";
import { ChefHat, CircleCheck, LoaderCircle, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Container, ScreenShell } from "./ui";

export default function Generating({ storeName, onDone }: { storeName: string; onDone: () => void }) {
  const { t } = useI18n();
  const [done, setDone] = useState(0);

  const steps = [
    t("Дивимося актуальні ціни в «{store}»", { store: storeName }),
    t("Рахуємо норму калорій та БЖВ"),
    t("Прибираємо стоп-продукти та алергени"),
    t("Підбираємо збалансовані страви на тиждень"),
  ];

  useEffect(() => {
    const timers = steps.map((_, index) =>
      window.setTimeout(() => setDone(index + 1), 650 * (index + 1)),
    );
    const finish = window.setTimeout(onDone, 650 * steps.length + 650);
    return () => {
      timers.forEach(window.clearTimeout);
      window.clearTimeout(finish);
    };
  }, [onDone, steps.length]);

  return (
    <ScreenShell className="flex items-center">
      <Container>
        <div className="mx-auto max-w-[420px] py-10 text-center">
          <div className="relative mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-[30px] bg-accent-soft">
            <ChefHat size={40} className="text-accent-deep" />
            <LoaderCircle size={22} className="absolute -bottom-1 -right-1 animate-spin text-accent" />
          </div>
          <h1 className="text-[26px] font-extrabold leading-tight">{t("Готуємо ваш раціон")}</h1>
          <p className="mt-2 text-sm text-muted">{t("Це займе кілька секунд")}</p>

          <div className="mt-8 space-y-3 text-left">
            {steps.map((step, index) => {
              const complete = index < done;
              const active = index === done;
              return (
                <div
                  key={step}
                  className={`flex items-center gap-3 rounded-card bg-white p-4 shadow-card transition-all duration-300 ${
                    complete || active ? "opacity-100" : "opacity-45"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                      complete ? "check-pop bg-mint text-[#2F7A55]" : active ? "bg-accent-soft text-accent" : "bg-canvas text-muted"
                    }`}
                  >
                    {complete ? <CircleCheck size={19} /> : active ? <LoaderCircle size={17} className="animate-spin" /> : <span className="text-xs">{index + 1}</span>}
                  </span>
                  <span className={`text-[13px] font-semibold leading-snug ${complete ? "text-ink" : "text-muted"}`}>{step}</span>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex items-center justify-center gap-2 text-xs font-bold text-accent-deep animate-pulse">
            <Sparkles size={15} /> {t("Плануємо 7 днів уперед")}
          </div>
        </div>
      </Container>
    </ScreenShell>
  );
}
