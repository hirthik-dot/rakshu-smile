"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { LOADING_MESSAGES } from "@/lib/constants";
import { fireExplosion } from "@/hooks/useConfetti";

type Props = { onComplete: () => void };

export function LoadingScreen({ onComplete }: Props) {
  const [progress, setProgress] = useState(0);
  const [msgIndex, setMsgIndex] = useState(0);
  const [done, setDone] = useState(false);
  const [showInfinity, setShowInfinity] = useState(false);

  useEffect(() => {
    const msgInterval = setInterval(() => {
      setMsgIndex((i) => (i + 1) % LOADING_MESSAGES.length);
    }, 500);

    const start = Date.now();
    const progInterval = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(99, Math.floor((elapsed / 4000) * 99));
      setProgress(pct);
      if (elapsed >= 3500) setShowInfinity(true);
      if (elapsed >= 4000) {
        clearInterval(progInterval);
        clearInterval(msgInterval);
        setDone(true);
        fireExplosion();
        setTimeout(onComplete, 600);
      }
    }, 50);

    return () => {
      clearInterval(msgInterval);
      clearInterval(progInterval);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          exit={{ scale: 2, opacity: 0, rotate: 15 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-gradient-to-br from-coral via-softpink to-golden"
        >
          <motion.h1
            animate={{ rotate: [-2, 2, -2] }}
            transition={{ repeat: Infinity, duration: 0.5 }}
            className="font-bangers text-3xl sm:text-4xl md:text-6xl text-white drop-shadow-lg mb-6 sm:mb-8 text-center px-4"
          >
            RAKSHUU.EXE LOADING...
          </motion.h1>
          <p className="font-press text-xs md:text-sm text-white/90 mb-6 h-12 text-center px-4 max-w-md">
            {LOADING_MESSAGES[msgIndex]}
          </p>
          <div className="w-[min(90vw,18rem)] sm:w-72 md:w-96 h-5 sm:h-6 bg-white/30 rounded-full overflow-hidden border-2 sm:border-4 border-white">
            <motion.div
              className="h-full bg-gradient-to-r from-mint to-golden rounded-full"
              style={{ width: showInfinity ? "100%" : `${progress}%` }}
            />
          </div>
          <p className="font-press text-2xl text-white mt-4">
            {showInfinity ? "∞%" : `${progress}%`}
          </p>
          <motion.p
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 1 }}
            className="font-caveat text-lg text-white mt-4"
          >
            please stand by for maximum chaos
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
