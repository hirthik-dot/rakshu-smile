"use client";

import { createContext, useContext, useCallback, useRef, useState, type ReactNode } from "react";
import { advanceKonami, type KonamiCode } from "@/lib/konami";

type KonamiContextValue = {
  progress: number;
  pushInput: (code: KonamiCode) => { correct: boolean; completed: boolean };
  reset: () => void;
  registerActivate: (fn: () => void) => void;
  registerHeartTap: () => void;
};

const KonamiContext = createContext<KonamiContextValue | null>(null);

export function KonamiProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState(0);
  const indexRef = useRef(0);
  const activateRef = useRef<(() => void) | null>(null);
  const heartTapsRef = useRef(0);
  const heartTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reset = useCallback(() => {
    indexRef.current = 0;
    setProgress(0);
  }, []);

  const pushInput = useCallback((code: KonamiCode) => {
    const prev = indexRef.current;
    const { nextIndex, completed } = advanceKonami(prev, code);
    indexRef.current = nextIndex;
    setProgress(nextIndex);
    const correct = completed || nextIndex === prev + 1 || (prev === 0 && nextIndex === 1);
    if (completed) activateRef.current?.();
    return { correct: !!correct, completed };
  }, []);

  const registerActivate = useCallback((fn: () => void) => {
    activateRef.current = fn;
  }, []);

  const registerHeartTap = useCallback(() => {
    if (heartTimerRef.current) clearTimeout(heartTimerRef.current);
    heartTapsRef.current += 1;
    if (heartTapsRef.current >= 7) {
      heartTapsRef.current = 0;
      activateRef.current?.();
      return;
    }
    heartTimerRef.current = setTimeout(() => {
      heartTapsRef.current = 0;
    }, 2000);
  }, []);

  return (
    <KonamiContext.Provider
      value={{ progress, pushInput, reset, registerActivate, registerHeartTap }}
    >
      {children}
    </KonamiContext.Provider>
  );
}

export function useKonami() {
  const ctx = useContext(KonamiContext);
  if (!ctx) throw new Error("useKonami must be used within KonamiProvider");
  return ctx;
}
