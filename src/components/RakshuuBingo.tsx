"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BINGO_ITEMS } from "@/lib/constants";
import { playClick, playBingo } from "@/lib/sounds";
import { fireConfetti } from "@/hooks/useConfetti";

export function RakshuuBingo() {
  const [marked, setMarked] = useState<Set<number>>(new Set([4]));
  const [bingo, setBingo] = useState(false);

  const checkBingo = useCallback((newMarked: Set<number>) => {
    const lines: number[][] = [];
    for (let r = 0; r < 5; r++) lines.push([0, 1, 2, 3, 4].map((c) => r * 5 + c));
    for (let c = 0; c < 5; c++) lines.push([0, 1, 2, 3, 4].map((r) => r * 5 + c));
    lines.push([0, 6, 12, 18, 24], [4, 8, 12, 16, 20]);

    for (const line of lines) {
      if (line.every((i) => newMarked.has(i))) return true;
    }
    return false;
  }, []);

  const toggle = (idx: number) => {
    if (idx === 4) return;
    playClick();
    setMarked((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      if (checkBingo(next) && !bingo) {
        setBingo(true);
        playBingo();
        fireConfetti();
      }
      return next;
    });
  };

  return (
    <section className="section-pad bg-gradient-to-br from-softpink to-coral/20">
      <h2 className="section-title text-gray-800">🎯 RAKSHUU BINGO 🎯</h2>
      <p className="font-caveat text-center text-lg sm:text-xl mb-6 px-2">
        how well do you know her? (too well)
      </p>

      <div className="w-full max-w-[min(100%,22rem)] sm:max-w-lg mx-auto grid grid-cols-5 gap-1.5 sm:gap-2 px-1">
        {BINGO_ITEMS.map((item, i) => (
          <motion.button
            key={item}
            type="button"
            whileTap={{ scale: 0.92 }}
            onClick={() => toggle(i)}
            className={`min-h-[3.5rem] sm:min-h-[4rem] p-1 sm:p-2 text-[9px] sm:text-[10px] md:text-xs font-press leading-[1.15] rounded-lg border-2 transition-all touch-manipulation ${
              marked.has(i)
                ? "bg-golden border-golden text-gray-900 shadow-md"
                : "bg-white/90 border-coral text-gray-700 active:bg-white"
            } ${i === 4 ? "bg-mint font-bangers text-[10px] sm:text-sm !leading-tight" : ""}`}
          >
            <span className="line-clamp-4">{item}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {bingo && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            onClick={() => setBingo(false)}
          >
            <div className="bg-golden p-6 sm:p-8 rounded-2xl text-center border-4 sm:border-8 border-coral max-w-sm w-full">
              <p className="font-bangers text-3xl sm:text-4xl text-gray-900 mb-2">BINGO!!!</p>
              <p className="font-caveat text-xl sm:text-2xl">YOU KNOW HER TOO WELL 😭</p>
              <p className="font-press text-xs mt-4 text-gray-600">(tap to close)</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
