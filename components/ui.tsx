"use client";

import { useEffect } from "react";
import { useI18n } from "@/lib/i18n";
import type { ReactNode } from "react";

export function ScreenShell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`min-h-screen bg-canvas pb-[calc(2.5rem+var(--smak-inset-bottom,env(safe-area-inset-bottom)))] pt-[var(--smak-inset-top,env(safe-area-inset-top))] ${className}`}
    >
      {children}
    </div>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[520px] px-4 ${className}`}>{children}</div>;
}

export function ProgressBar({ step, total = 7 }: { step: number; total?: number }) {
  const { t } = useI18n();
  return (
    <div className="flex items-center gap-1.5" aria-label={t("Крок {step} з {total}", { step, total })}>
      {Array.from({ length: total }).map((_, index) => (
        <div
          key={index}
          className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
            index < step ? "bg-accent" : "bg-[#E6E8EC]"
          }`}
        />
      ))}
    </div>
  );
}

export function TopBar({
  title,
  subtitle,
  onBack,
  right,
}: {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  right?: ReactNode;
}) {
  const { t } = useI18n();
  return (
    <div className="flex items-start justify-between gap-3 pb-4">
      <div className="min-w-0">
        {onBack && (
          <button
            onClick={onBack}
            className="pressed -ml-2 mb-2 inline-flex min-h-[44px] items-center gap-1 rounded-pill px-2 text-sm font-semibold text-muted"
            aria-label={t("Назад")}
          >
            <span aria-hidden>←</span> {t("Назад")}
          </button>
        )}
        <h1 className="text-[26px] font-extrabold leading-tight tracking-tight text-ink">{title}</h1>
        {subtitle && <p className="mt-1 text-sm leading-snug text-muted">{subtitle}</p>}
      </div>
      {right}
    </div>
  );
}

export function Button({
  children,
  onClick,
  variant = "primary",
  disabled = false,
  full = false,
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost" | "soft" | "dark";
  disabled?: boolean;
  full?: boolean;
  className?: string;
}) {
  const styles = {
    primary: "bg-accent text-white shadow-float hover:bg-accent-deep",
    ghost: "bg-white text-ink border border-[#ECEEF1] hover:bg-[#FAFAFB]",
    soft: "bg-accent-soft text-accent-deep hover:bg-[#FFE6D2]",
    dark: "bg-ink text-white hover:bg-black",
  }[variant];
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`pressed inline-flex min-h-[52px] items-center justify-center gap-2 rounded-card px-5 text-[15px] font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${styles} ${
        full ? "w-full" : ""
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function Card({
  children,
  className = "",
  onClick,
  id,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  id?: string;
}) {
  const Tag = onClick ? "button" : "div";
  return (
    <Tag
      id={id}
      onClick={onClick}
      className={`card-surface text-left ${onClick ? "pressed w-full transition-shadow hover:shadow-md" : ""} ${className}`}
    >
      {children}
    </Tag>
  );
}

export function SectionTitle({ children, hint }: { children: ReactNode; hint?: string }) {
  return (
    <div className="mb-3">
      <h2 className="text-[17px] font-extrabold text-ink">{children}</h2>
      {hint && <p className="mt-0.5 text-xs text-muted">{hint}</p>}
    </div>
  );
}

export function Toggle({ value, onChange }: { value: boolean; onChange: (next: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={value}
      onClick={() => onChange(!value)}
      className="pressed flex h-11 w-14 shrink-0 items-center justify-center"
    >
      <span
        className={`relative block h-[30px] w-[52px] rounded-pill transition-colors ${
          value ? "bg-accent" : "bg-[#DDE0E5]"
        }`}
      >
        <span
          className={`absolute top-[3px] h-6 w-6 rounded-full bg-white shadow transition-all ${
            value ? "left-[25px]" : "left-[3px]"
          }`}
        />
      </span>
    </button>
  );
}

export function Counter({
  value,
  onChange,
  min = 1,
  max = 12,
}: {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
}) {
  const { t } = useI18n();
  return (
    <div className="inline-flex items-center gap-4 rounded-pill bg-white p-1.5 shadow-card">
      <button
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        className="pressed flex h-11 w-11 items-center justify-center rounded-full bg-canvas text-xl font-bold text-ink disabled:opacity-30"
        aria-label={t("Зменшити")}
      >
        −
      </button>
      <span className="min-w-[28px] text-center text-xl font-extrabold tabular-nums">{value}</span>
      <button
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        className="pressed flex h-11 w-11 items-center justify-center rounded-full bg-accent text-xl font-bold text-white disabled:opacity-30"
        aria-label={t("Збільшити")}
      >
        +
      </button>
    </div>
  );
}

export function Checkbox({
  checked,
  onChange,
  label,
  hint,
  emoji,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  hint?: string;
  emoji?: string;
}) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className={`pressed flex w-full items-center gap-3 rounded-card border p-3.5 text-left transition-colors ${
        checked ? "border-accent bg-accent-soft/60" : "border-transparent bg-[#F6F7F9]"
      }`}
    >
      {emoji && <span className="text-xl">{emoji}</span>}
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold text-ink">{label}</span>
        {hint && <span className="mt-0.5 block text-xs text-muted">{hint}</span>}
      </span>
      <span
        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${
          checked ? "border-accent bg-accent text-white" : "border-[#D3D7DD] bg-white"
        }`}
      >
        {checked ? "✓" : ""}
      </span>
    </button>
  );
}

export function Ring({
  value,
  target,
  label,
  sublabel,
}: {
  value: number;
  target: number;
  label: string;
  sublabel: string;
}) {
  const { t, lang } = useI18n();
  const percent = target > 0 ? Math.min((value / target) * 100, 100) : 0;
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="flex items-center gap-4">
      <div className="relative h-[118px] w-[118px] shrink-0">
        <svg viewBox="0 0 118 118" className="h-full w-full -rotate-90">
          <circle cx="59" cy="59" r={radius} fill="none" stroke="#EFF0F3" strokeWidth="10" />
          <circle
            cx="59"
            cy="59"
            r={radius}
            fill="none"
            stroke="#FF8A3D"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={circumference * (1 - percent / 100)}
            className="transition-all duration-700"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[22px] font-extrabold leading-none text-ink">{label}</span>
          <span className="mt-1 text-[10px] font-medium text-muted">{t("kcal/день")}</span>
        </div>
      </div>
      <div>
        <p className="text-sm font-bold text-ink">{t("Калорійність")}</p>
        <p className="mt-1 text-xs leading-snug text-muted">{sublabel}</p>
        <p className="mt-2 text-xs font-semibold text-accent-deep">{t("Норма: {n} ккал", { n: Math.round(target).toLocaleString(lang === "uk" ? "uk-UA" : lang === "ru" ? "ru-RU" : "en-US") })}</p>
      </div>
    </div>
  );
}

export function InfoPlate({ children, tone = "accent" }: { children: ReactNode; tone?: "accent" | "mint" | "lilac" }) {
  const tones = {
    accent: "bg-accent-soft text-accent-deep",
    mint: "bg-mint text-[#2F7A55]",
    lilac: "bg-lilac text-[#6654A6]",
  }[tone];
  return <div className={`rounded-card px-4 py-3 text-[13px] font-semibold leading-snug ${tones}`}>{children}</div>;
}

export function Modal({
  children,
  onClose,
  title,
}: {
  children: ReactNode;
  onClose: () => void;
  title?: string;
}) {
  // Keep the page behind the sheet still and let Esc close it.
  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const { t } = useI18n();

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center" role="dialog" aria-modal="true">
      <button className="overlay absolute inset-0" onClick={onClose} aria-label={t("Закрити")} />
      <div className="relative mx-auto flex max-h-[92vh] w-full max-w-[520px] flex-col overflow-hidden rounded-t-[26px] bg-white shadow-2xl animate-fade-up sm:rounded-[26px]">
        <div className="flex items-center justify-between border-b border-[#F0F1F4] px-5 py-4">
          <h2 className="text-lg font-extrabold">{title}</h2>
          <button onClick={onClose} className="pressed flex h-11 w-11 items-center justify-center rounded-full bg-canvas text-lg" aria-label={t("Закрити")}>
            ×
          </button>
        </div>
        <div className="no-scrollbar overscroll-contain overflow-y-auto px-5 pb-[calc(2rem+var(--smak-inset-bottom,env(safe-area-inset-bottom)))] pt-4">{children}</div>
      </div>
    </div>
  );
}
