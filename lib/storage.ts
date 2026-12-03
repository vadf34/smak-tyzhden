import { detectLang } from "./i18n";
import type { Lang, Profile } from "./types";

const STORAGE_KEY = "smak-tyzhden-v1";

export const DEFAULT_PROFILE: Profile = {
  stores: ["atb"],
  adults: 2,
  children: [],
  meals: {
    personal: { breakfast: true, lunch: false, dinner: false },
    family: { breakfast: false, lunch: true, dinner: true },
  },
  budget: 2500,
  allergies: [],
  stopProducts: [],
  equipment: ["stove"],
};

export type StoredState = {
  profile: Profile;
  overrides: Record<string, string>;
  checked: string[];
  onboarded: boolean;
  lang: Lang;
};

export const DEFAULT_STATE: StoredState = {
  profile: DEFAULT_PROFILE,
  overrides: {},
  checked: [],
  onboarded: false,
  lang: "uk",
};

export function loadState(): StoredState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STATE, lang: detectLang() };
    const parsed = JSON.parse(raw) as Partial<StoredState>;
    return {
      profile: { ...DEFAULT_PROFILE, ...(parsed.profile ?? {}), meals: { ...DEFAULT_PROFILE.meals, ...(parsed.profile?.meals ?? {}) } },
      overrides: parsed.overrides ?? {},
      checked: parsed.checked ?? [],
      onboarded: parsed.onboarded ?? false,
      lang: parsed.lang === "en" || parsed.lang === "ru" ? parsed.lang : detectLang(),
    };
  } catch {
    return { ...DEFAULT_STATE, lang: detectLang() };
  }
}

export function saveState(state: StoredState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Приватний режим або повний диск — працюємо без збереження.
  }
}
