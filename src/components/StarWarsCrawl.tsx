"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { STAR_WARS_TEXT } from "@/lib/constants";
import { playDramatic, playClick } from "@/lib/sounds";

const CRAWL_DURATION_MS = 90000; // 90 seconds — slow enough to actually read on mobile

export function StarWarsCrawl() {
  const sectionRef = useRef<HTMLElement>(null);
  const [playCount, setPlayCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasFinished, setHasFinished] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const startCrawl = useCallback(() => {
    setShowIntro(false);
    setHasFinished(false);
    setIsPlaying(true);
    setPlayCount((c) => c + 1);
    playDramatic();
  }, []);

  const replay = useCallback(() => {
    playClick();
    startCrawl();
  }, [startCrawl]);

  // When she scrolls here, show the intro — but never auto-start (she taps when ready)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isPlaying) {
          setShowIntro(true);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [isPlaying]);

  useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(() => {
      setIsPlaying(false);
      setHasFinished(true);
      setShowIntro(true);
    }, CRAWL_DURATION_MS);

    return () => clearTimeout(timer);
  }, [isPlaying, playCount]);

  return (
    <section
      ref={sectionRef}
      id="starwars-section"
      className="relative min-h-[100dvh] overflow-hidden bg-black"
    >
      <div className="absolute inset-0 stars-bg" />

      {/* Persistent header — always visible, pulses forever */}
      <div className="absolute top-0 left-0 right-0 z-30 pt-[max(0.75rem,env(safe-area-inset-top))] pb-4 bg-gradient-to-b from-black via-black/90 to-transparent">
        <motion.p
          animate={{ opacity: [0.7, 1, 0.7], y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="font-bangers text-golden text-xl sm:text-2xl text-center px-4"
        >
          Her story continues below ↓
        </motion.p>
        {!isPlaying && showIntro && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-caveat text-yellow-200/80 text-center text-base sm:text-lg mt-1"
          >
            {hasFinished ? "Episode 1 complete — replay anytime" : "Episode 1 starting..."}
          </motion.p>
        )}
        {isPlaying && (
          <p className="font-press text-[10px] text-yellow-500/70 text-center mt-2">
            scroll slowly · enjoy the crawl
          </p>
        )}
      </div>

      {/* Intro card before / between replays */}
      <AnimatePresence>
        {showIntro && !isPlaying && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 pt-24"
          >
            <p className="font-bangers text-3xl sm:text-4xl text-yellow-400 text-center mb-4">
              Episode 1: THE RAKSHUU AWAKENING
            </p>
            <p className="font-caveat text-yellow-100/90 text-lg text-center max-w-md mb-8">
              A long time ago in a city not so far away… tap below when you&apos;re ready
            </p>
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={replay}
              className="px-8 py-4 bg-golden text-gray-900 font-bangers text-xl rounded-full border-4 border-yellow-600 shadow-lg touch-manipulation"
            >
              {hasFinished ? "▶ REPLAY THE STORY" : "▶ START THE CRAWL"}
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="crawl-container absolute inset-x-0 bottom-0 top-[22%] sm:top-[24%] flex justify-center overflow-hidden z-10"
        style={{ perspective: "280px", perspectiveOrigin: "50% 0%" }}
      >
        {isPlaying && (
          <div
            key={playCount}
            className="crawl-text crawl-text-active relative w-[92%] sm:w-[80%] max-w-xl mx-auto text-center"
            style={{ animationDuration: `${CRAWL_DURATION_MS}ms` }}
          >
            <p className="font-bangers text-2xl sm:text-3xl mb-6 text-yellow-400">
              STAR WARS but make it Rakshuu
            </p>
            <pre className="whitespace-pre-wrap font-press text-yellow-300/90 text-left text-[11px] sm:text-sm leading-relaxed px-2 pb-[40vh]">
              {STAR_WARS_TEXT}
            </pre>
          </div>
        )}
      </div>

      {/* Replay bar after crawl ends — stays until she taps replay */}
      <AnimatePresence>
        {hasFinished && !isPlaying && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute bottom-0 left-0 right-0 z-30 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-black via-black/95 to-transparent"
          >
            <p className="font-caveat text-center text-yellow-200 mb-3 text-lg">
              Her story continues… again? 💛
            </p>
            <button
              type="button"
              onClick={replay}
              className="w-full max-w-sm mx-auto block py-4 bg-coral text-white font-bangers text-lg rounded-full border-4 border-golden touch-manipulation active:scale-95"
            >
              ↻ REPLAY EPISODE 1
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
