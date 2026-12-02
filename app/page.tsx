"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ChefHat, LoaderCircle } from "lucide-react";
import DaySheet from "@/components/DaySheet";
import Generating from "@/components/Generating";
import Onboarding from "@/components/Onboarding";
import PlanScreen from "@/components/PlanScreen";
import RecipeCatalog from "@/components/RecipeCatalog";
import SettingsSheet from "@/components/SettingsSheet";
import ShoppingScreen from "@/components/ShoppingScreen";
import { buildPlan, getStore } from "@/lib/planner";
import { DEFAULT_STATE, loadState, saveState, type StoredState } from "@/lib/storage";
import type { Profile } from "@/lib/types";

type Screen = "onboarding" | "generating" | "plan" | "shopping" | "catalog";

export default function Home() {
  const [hydrated, setHydrated] = useState(false);
  const [state, setState] = useState<StoredState>(DEFAULT_STATE);
  const [screen, setScreen] = useState<Screen>("onboarding");
  const [activeDay, setActiveDay] = useState<number | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    const loaded = loadState();
    setState(loaded);
    setScreen(loaded.onboarded ? "plan" : "onboarding");
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveState(state);
  }, [state, hydrated]);

  const plan = useMemo(
    () => buildPlan(state.profile, state.overrides),
    [state.profile, state.overrides],
  );

  const handleFinish = useCallback((profile: Profile) => {
    setState((prev) => ({ ...prev, profile, onboarded: true }));
    setScreen("generating");
  }, []);

  const handleGenerated = useCallback(() => setScreen("plan"), []);

  const handleReplace = useCallback((key: string, recipeId: string) => {
    setState((prev) => ({ ...prev, overrides: { ...prev.overrides, [key]: recipeId } }));
  }, []);

  const handleToggleChecked = useCallback((productId: string) => {
    setState((prev) => ({
      ...prev,
      checked: prev.checked.includes(productId)
        ? prev.checked.filter((id) => id !== productId)
        : [...prev.checked, productId],
    }));
  }, []);

  const handleProfileChange = useCallback((profile: Profile) => {
    setState((prev) => ({ ...prev, profile }));
  }, []);

  const handleStoreChange = useCallback((storeId: string) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        stores: [storeId, ...prev.profile.stores.filter((id) => id !== storeId)],
      },
    }));
  }, []);

  const handleReset = useCallback(() => {
    try {
      window.localStorage.removeItem("smak-tyzhden-v1");
    } catch {}
    setState(DEFAULT_STATE);
    setScreen("onboarding");
    setActiveDay(null);
    setSettingsOpen(false);
  }, []);

  if (!hydrated) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-canvas">
        <div className="flex flex-col items-center gap-3 text-accent">
          <div className="flex h-16 w-16 items-center justify-center rounded-[22px] bg-white shadow-card">
            <ChefHat size={30} />
          </div>
          <LoaderCircle size={20} className="animate-spin" />
        </div>
      </main>
    );
  }

  if (screen === "onboarding") {
    return <Onboarding initial={state.profile} onFinish={handleFinish} />;
  }

  if (screen === "generating") {
    return <Generating storeName={getStore(state.profile.stores[0]).name} onDone={handleGenerated} />;
  }

  if (screen === "catalog") {
    return <RecipeCatalog profile={state.profile} onClose={() => setScreen("plan")} />;
  }

  if (screen === "shopping") {
    return (
      <ShoppingScreen
        plan={plan}
        profile={state.profile}
        checked={state.checked}
        onToggle={handleToggleChecked}
        onStoreChange={handleStoreChange}
        onBack={() => setScreen("plan")}
      />
    );
  }

  return (
    <>
      <PlanScreen
        profile={state.profile}
        plan={plan}
        onOpenShopping={() => setScreen("shopping")}
        onOpenCatalog={() => setScreen("catalog")}
        onOpenSettings={() => setSettingsOpen(true)}
        onSelectDay={setActiveDay}
        onReset={handleReset}
      />

      {activeDay !== null && plan.days[activeDay] && (
        <DaySheet
          day={plan.days[activeDay]}
          profile={state.profile}
          overrides={state.overrides}
          plannedRecipeIds={plan.days.flatMap((day) => day.meals.map((meal) => meal.recipeId))}
          onReplace={handleReplace}
          onClose={() => setActiveDay(null)}
        />
      )}

      {settingsOpen && (
        <SettingsSheet
          profile={state.profile}
          plan={plan}
          onChange={handleProfileChange}
          onOpenCatalog={() => {
            setSettingsOpen(false);
            setScreen("catalog");
          }}
          onClose={() => setSettingsOpen(false)}
          onReset={handleReset}
        />
      )}
    </>
  );
}
