"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MOBILE_TO_CODE, KONAMI_LABELS, type MobileKonamiKey, type KonamiCode } from "@/lib/konami";
import { playClick, playSqueak } from "@/lib/sounds";

type Props = {
  progress: number;
  onInput: (code: KonamiCode) => { correct: boolean; completed: boolean };
  onReset: () => void;
};

const PAD_BUTTONS: { key: MobileKonamiKey; label: string; className: string }[] = [
  { key: "up", label: "↑", className: "col-start-2" },
  { key: "left", label: "←", className: "col-start-1 row-start-2" },
  { key: "down", label: "↓", className: "col-start-2 row-start-2" },
  { key: "right", label: "→", className: "col-start-3 row-start-2" },
];

export function KonamiMobilePad({ progress, onInput, onReset }: Props) {
  const [open, setOpen] = useState(false);
  const [wrongFlash, setWrongFlash] = useState(false);
  const [showFab, setShowFab] = useState(false);

  useEffect(() => {
    const touch =
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0 ||
      window.matchMedia("(pointer: coarse)").matches;
    setShowFab(touch);
  }, []);

  const handlePress = (key: MobileKonamiKey) => {
    const code = MOBILE_TO_CODE[key];
    const { correct, completed } = onInput(code);
    if (!correct) {
      playSqueak();
      onReset();
      setWrongFlash(true);
      setTimeout(() => setWrongFlash(false), 400);
      return;
    }
    playClick();
    if (completed) setOpen(false);
  };

  if (!showFab) return null;

  return (
    <>
      <motion.button
        type="button"
        aria-label="Open secret code pad"
        onClick={() => setOpen((o) => !o)}
        whileTap={{ scale: 0.9 }}
        className="fixed z-[90] bottom-[max(5.5rem,calc(env(safe-area-inset-bottom)+1rem))] right-3 w-14 h-14 rounded-full bg-gradient-to-br from-coral to-golden text-2xl shadow-xl border-4 border-white flex items-center justify-center touch-manipulation"
      >
        🎮
      </motion.button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[91] bg-black/60"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={`fixed z-[92] left-0 right-0 bottom-0 rounded-t-3xl bg-gray-900 border-t-4 border-golden p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] ${
                wrongFlash ? "animate-shake" : ""
              }`}
            >
              <div className="w-12 h-1 bg-gray-600 rounded-full mx-auto mb-3" />
              <p className="font-bangers text-golden text-center text-xl mb-1">
                SECRET CODE PAD 📱
              </p>
              <p className="font-caveat text-white/90 text-center text-base mb-4 px-2">
                Tap the buttons in order — same as the classic cheat code!
              </p>

              <div className="flex justify-center gap-1.5 mb-5 flex-wrap px-1">
                {KONAMI_LABELS.map((label, i) => (
                  <span
                    key={i}
                    className={`min-w-[1.75rem] h-7 px-1 flex items-center justify-center rounded font-press text-[10px] border-2 ${
                      i < progress
                        ? "bg-golden border-golden text-gray-900"
                        : i === progress
                          ? "border-coral text-coral animate-pulse scale-110"
                          : "border-gray-600 text-gray-500"
                    }`}
                  >
                    {label}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3 max-w-[240px] mx-auto mb-4">
                {PAD_BUTTONS.map((btn) => (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => handlePress(btn.key)}
                    className={`${btn.className} h-16 rounded-2xl bg-coral text-white font-bangers text-3xl active:scale-90 shadow-lg border-2 border-white/40 touch-manipulation`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>

              <div className="flex justify-center gap-4">
                <button
                  type="button"
                  onClick={() => handlePress("b")}
                  className="min-w-[5rem] py-4 rounded-2xl bg-purple-600 text-white font-bangers text-2xl active:scale-90 touch-manipulation border-2 border-white/30"
                >
                  B
                </button>
                <button
                  type="button"
                  onClick={() => handlePress("a")}
                  className="min-w-[5rem] py-4 rounded-2xl bg-green-600 text-white font-bangers text-2xl active:scale-90 touch-manipulation border-2 border-white/30"
                >
                  A
                </button>
              </div>

              <p className="font-press text-[10px] text-gray-400 text-center mt-4">
                {progress}/10 · wrong tap resets · or tap 💛 7× in footer
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
