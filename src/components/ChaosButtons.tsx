"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { COMPLIMENTS } from "@/lib/constants";
import { RakshuuImage } from "./RakshuuImage";
import { playBoing, playAngelChoir, playClick, playSqueak } from "@/lib/sounds";
import { fireConfetti } from "@/hooks/useConfetti";

type Props = {
  images: string[];
  onChaosMode: () => void;
};

export function ChaosButtons({ images, onChaosMode }: Props) {
  const [compliment, setCompliment] = useState<string | null>(null);
  const [summon, setSummon] = useState(false);
  const [facts, setFacts] = useState(false);
  const [help911, setHelp911] = useState(false);
  const [conga, setConga] = useState(false);
  const [helpStep, setHelpStep] = useState(0);

  const buttons = [
    {
      color: "bg-red-500",
      label: "🔴 DO NOT PRESS",
      action: () => {
        playBoing();
        setConga(true);
        setTimeout(() => setConga(false), 8000);
      },
    },
    {
      color: "bg-yellow-400",
      label: "🟡 COMPLIMENT GENERATOR",
      action: () => {
        playClick();
        setCompliment(COMPLIMENTS[Math.floor(Math.random() * COMPLIMENTS.length)]);
        setTimeout(() => setCompliment(null), 5000);
      },
    },
    {
      color: "bg-green-500",
      label: "🟢 SUMMON RAKSHUU",
      action: () => {
        playAngelChoir();
        setSummon(true);
        setTimeout(() => setSummon(false), 4000);
      },
    },
    {
      color: "bg-blue-500",
      label: "🔵 ACTIVATE CHAOS MODE",
      action: () => {
        playSqueak();
        onChaosMode();
      },
    },
    {
      color: "bg-purple-500",
      label: "🟣 FACTS ONLY",
      action: () => {
        playClick();
        setFacts(true);
      },
    },
    {
      color: "bg-gray-800",
      label: "⚫ SEND HELP",
      action: () => {
        playClick();
        setHelp911(true);
        setHelpStep(0);
      },
    },
  ];

  return (
    <section className="section-pad bg-warmcream">
      <h2 className="section-title text-gray-800">🎛️ CHAOS CONTROL PANEL 🎛️</h2>

      <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3 sm:gap-4 max-w-lg sm:max-w-4xl mx-auto">
        {buttons.map((btn) => (
          <motion.button
            key={btn.label}
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={btn.action}
            className={`${btn.color} text-white font-bangers text-base sm:text-lg w-full sm:w-auto sm:min-w-[200px] px-5 py-4 rounded-xl shadow-lg border-4 border-white/50 touch-manipulation min-h-[52px]`}
          >
            {btn.label}
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {compliment && (
          <motion.div
            initial={{ scale: 0, y: 50 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0 }}
            className="fixed top-1/4 left-3 right-3 sm:left-1/2 sm:right-auto sm:-translate-x-1/2 z-50 bg-softpink p-5 sm:p-6 rounded-2xl shadow-2xl sm:max-w-md text-center border-4 border-coral"
          >
            <p className="font-caveat text-xl sm:text-2xl">{compliment}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {summon && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex items-center justify-center"
          >
            <div
              className="absolute inset-0"
              style={{ background: "radial-gradient(circle at center, rgba(255,255,200,0.3) 0%, transparent 50%)" }}
            />
            <motion.div
              initial={{ scale: 0, y: 100 }}
              animate={{ scale: 1, y: 0 }}
              className="relative w-[min(85vw,16rem)] aspect-[3/4] sm:w-80 sm:h-96 rounded-full overflow-hidden border-4 sm:border-8 border-golden shadow-[0_0_60px_gold]"
            >
              <RakshuuImage src={images[0]} alt="Summoned Rakshuu" fill />
            </motion.div>
            <p className="absolute bottom-16 sm:bottom-20 font-pacifico text-2xl sm:text-4xl text-golden px-4 text-center">
              ✨ She has arrived ✨
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {facts && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            onClick={() => setFacts(false)}
          >
            <div className="bg-white p-8 rounded-xl max-w-md text-center border-4 border-purple-500">
              <p className="font-bangers text-2xl mb-4">FACTS ONLY™</p>
              <p className="font-caveat text-xl">
                FACT: Rakshuu is the best. This is not up for debate. Thank you for attending my TED talk.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {help911 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
            onClick={() => {
              if (helpStep < 2) {
                setHelpStep((s) => s + 1);
              } else {
                setHelp911(false);
              }
            }}
          >
            <div className="bg-gray-900 border-4 border-red-600 p-8 rounded-xl max-w-md w-full font-press text-green-400">
              {helpStep === 0 && <p className="text-xl">📞 911 what&apos;s your emergency?</p>}
              {helpStep === 1 && <p className="text-xl animate-pulse">&gt; Connecting...</p>}
              {helpStep === 2 && (
                <p className="text-xl text-red-400">
                  &gt; She&apos;s TOO cute and I can&apos;t handle it 😭
                </p>
              )}
              <p className="text-xs mt-4 text-gray-500">(tap to continue)</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {conga && (
          <div className="fixed inset-0 z-40 pointer-events-none overflow-hidden">
            {images.map((img, i) => (
              <motion.div
                key={img + i}
                initial={{ x: -200, y: `${10 + (i % 5) * 18}%` }}
                animate={{ x: "110vw" }}
                transition={{ duration: 6 + i * 0.3, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
                className="absolute w-24 h-32 md:w-32 md:h-40 rounded-lg overflow-hidden border-4 border-coral shadow-xl"
                style={{ top: `${10 + (i % 5) * 15}%` }}
              >
                <RakshuuImage src={img} alt="Conga" fill />
                <span className="absolute -bottom-6 left-0 right-0 text-center font-bangers text-xs text-coral">
                  🎵 conga 🎵
                </span>
              </motion.div>
            ))}
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
