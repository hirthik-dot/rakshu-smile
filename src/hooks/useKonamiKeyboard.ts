"use client";

import { useEffect } from "react";
import { useKonami } from "@/context/KonamiContext";
import type { KonamiCode } from "@/lib/konami";

export function useKonamiKeyboard() {
  const { pushInput } = useKonami();

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      pushInput(e.code as KonamiCode);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [pushInput]);
}
