"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { fireConfettiCannon } from "@/hooks/useConfetti";
import { playClick, startLofiBeat, resumeAudio } from "@/lib/sounds";
import { useKonami } from "@/context/KonamiContext";
import { LottieHearts } from "./LottieHearts";

export function Footer() {
  const [muted, setMuted] = useState(true);
  const stopBeatRef = useRef<(() => void) | null>(null);
  const { registerHeartTap } = useKonami();

  useEffect(() => {
    stopBeatRef.current = startLofiBeat(true);
    return () => {
      stopBeatRef.current?.();
    };
  }, []);

  const toggleMute = () => {
    resumeAudio();
    stopBeatRef.current?.();
    const newMuted = !muted;
    setMuted(newMuted);
    stopBeatRef.current = startLofiBeat(newMuted);
  };

  const sendSmile = () => {
    playClick();
    fireConfettiCannon();
  };

  return (
    <footer className="section-pad bg-gradient-to-t from-coral/30 to-warmcream text-center pb-[max(2rem,env(safe-area-inset-bottom))]">
      <button
        type="button"
        onClick={registerHeartTap}
        className="w-24 h-24 mx-auto mb-6 block touch-manipulation active:scale-95 transition-transform"
        aria-label="Tap 7 times for secret"
      >
        <LottieHearts className="w-full h-full pointer-events-none" />
      </button>

      <p className="font-caveat text-lg sm:text-xl md:text-2xl text-gray-800 max-w-2xl mx-auto mb-6 px-2">
        This chaotic website was built with 💛, zero sleep, and an unhealthy amount of love
      </p>

      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={sendSmile}
        className="w-full max-w-sm mx-auto px-6 py-4 sm:py-5 bg-coral text-white font-bangers text-xl sm:text-2xl rounded-full shadow-xl mb-6 border-4 border-golden touch-manipulation"
      >
        SEND A SMILE BACK 😊
      </motion.button>

      <p className="font-press text-[10px] sm:text-xs text-gray-500 mb-4 px-4">
        No Rakshuus were harmed in the making of this website
      </p>

      <button
        type="button"
        onClick={toggleMute}
        className="font-press text-xs sm:text-sm px-5 py-3 bg-mint/50 rounded-full active:bg-mint touch-manipulation min-h-[44px]"
      >
        {muted ? "🔇 Unmute lo-fi beat" : "🔊 Mute lo-fi beat"}
      </button>

      <div className="mt-8 px-4 space-y-2">
        <p className="font-caveat text-sm sm:text-base text-gray-500">
          📱 On your phone? Tap the <strong>🎮 button</strong> (bottom-right) and enter the code!
        </p>
        <p className="font-caveat text-sm text-gray-400">
          Or tap the 💛 above <strong>7 times fast</strong> · Desktop: ↑↑↓↓←→←→BA
        </p>
      </div>
    </footer>
  );
}
