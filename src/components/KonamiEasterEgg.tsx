"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useKonami } from "@/context/KonamiContext";
import { useKonamiKeyboard } from "@/hooks/useKonamiKeyboard";
import { KonamiMobilePad } from "./KonamiMobilePad";
import { fireExplosion } from "@/hooks/useConfetti";
import { playFanfare, playAngelChoir } from "@/lib/sounds";
import { RakshuuImage } from "./RakshuuImage";

type Props = { images: string[] };

export function KonamiEasterEgg({ images }: Props) {
  const { progress, pushInput, reset, registerActivate } = useKonami();
  useKonamiKeyboard();

  const [active, setActive] = useState(false);
  const [typedText, setTypedText] = useState("");
  const [phase, setPhase] = useState<"typing" | "flash" | "finale">("typing");
  const [flashIndex, setFlashIndex] = useState(0);

  const runActivationSequence = useCallback(() => {
    setActive(true);
    setPhase("typing");
    setTypedText("");
    fireExplosion();
    playFanfare();

    const fullText = "RAKSHUU MODE: ACTIVATED";
    let i = 0;
    const typeInterval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(typeInterval);
        setPhase("flash");
        playAngelChoir();

        let fi = 0;
        const flashInterval = setInterval(() => {
          setFlashIndex(fi % images.length);
          fi++;
          if (fi > images.length * 3) {
            clearInterval(flashInterval);
            setPhase("finale");
          }
        }, 150);
      }
    }, 80);
  }, [images.length]);

  useEffect(() => {
    registerActivate(runActivationSequence);
  }, [registerActivate, runActivationSequence]);

  const handleMobileInput = (code: Parameters<typeof pushInput>[0]) => pushInput(code);

  return (
    <>
      <KonamiMobilePad progress={progress} onInput={handleMobileInput} onReset={reset} />

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9998] bg-black flex flex-col items-center justify-center p-4"
            onClick={() => phase === "finale" && setActive(false)}
          >
            {phase === "typing" && (
              <p className="font-press text-xl sm:text-2xl md:text-4xl text-green-400 text-center px-2">
                {typedText}
                <span className="animate-pulse">_</span>
              </p>
            )}

            {phase === "flash" && (
              <div className="relative w-full max-w-sm aspect-[3/4] mx-auto">
                <RakshuuImage src={images[flashIndex]} alt="Flash" fill className="object-contain" />
              </div>
            )}

            {phase === "finale" && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-center w-full max-w-sm px-2"
              >
                <div className="relative w-full aspect-[3/4] max-h-[60vh] mx-auto mb-6 rounded-2xl overflow-hidden border-4 border-golden">
                  <RakshuuImage src={images[0]} alt="The one" fill />
                </div>
                <p className="font-bangers text-xl sm:text-2xl md:text-3xl text-golden mb-4">
                  YOU FOUND THE SECRET.
                </p>
                <p className="font-caveat text-lg sm:text-xl text-white">
                  SHE&apos;S THE BEST. YOU ALREADY KNEW THAT.
                </p>
                <p className="font-press text-xs text-gray-500 mt-6">(tap anywhere to exit)</p>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
