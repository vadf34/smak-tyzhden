"use client";

import { useEffect } from "react";

export default function SWRegister() {
  useEffect(() => {
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Плавна деградація: без service worker застосунок працює як звичайний сайт.
      });
    }
  }, []);
  return null;
}
