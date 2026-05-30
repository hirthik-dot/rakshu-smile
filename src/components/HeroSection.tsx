"use client";

import { motion } from "framer-motion";
import { TICKER_TEXT } from "@/lib/constants";
import { RakshuuImage } from "./RakshuuImage";
import { playDramatic } from "@/lib/sounds";

type Props = { heroImage: string };

export function HeroSection({ heroImage }: Props) {
  return (
    <section className="relative min-h-[100dvh] bg-gray-900 overflow-hidden pb-14">
      <motion.div
        initial={{ x: -500 }}
        animate={{ x: 0 }}
        transition={{ type: "spring", stiffness: 80, delay: 0.3 }}
        className="absolute top-[max(0.75rem,env(safe-area-inset-top))] left-0 right-0 z-20 bg-red-600 py-2 sm:py-3 px-3"
      >
        <p className="font-bangers text-xl sm:text-2xl md:text-4xl text-white text-center animate-pulse">
          ⚡ BREAKING NEWS ⚡
        </p>
      </motion.div>

      <div className="pt-24 sm:pt-32 pb-8 px-3 sm:px-4 max-w-6xl mx-auto">
        <div className="bg-gradient-to-b from-blue-900 to-blue-950 rounded-lg border-2 sm:border-4 border-yellow-500 p-3 sm:p-6 shadow-2xl">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-yellow-500/50 pb-3 mb-4">
            <h1 className="font-press text-[10px] sm:text-xs md:text-sm text-yellow-400 leading-relaxed">
              RAKSHUU NEWS NETWORK (RNN) — 24/7 Live
            </h1>
            <span className="font-bangers text-red-500 text-sm self-start sm:self-auto animate-pulse-live">
              ● LIVE
            </span>
          </div>

          <p
            className="font-caveat text-lg sm:text-xl md:text-2xl text-white mb-4 sm:mb-6 italic active:text-golden transition-colors touch-manipulation"
            onClick={() => playDramatic()}
          >
            Good evening. We interrupt your sadness for this important update.
          </p>

          <div className="relative aspect-[4/3] sm:aspect-video w-full rounded overflow-hidden border-2 sm:border-4 border-red-600">
            <RakshuuImage src={heroImage} alt="Rakshuu LIVE" fill className="object-cover" priority />
            <motion.span
              animate={{ scale: [1, 1.15, 1], opacity: [1, 0.8, 1] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="absolute top-3 left-3 bg-red-600 text-white font-press text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded flex items-center gap-2"
            >
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              LIVE
            </motion.span>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3 sm:p-4">
              <p className="font-bangers text-white text-base sm:text-lg md:text-2xl">
                EXCLUSIVE: Rakshuu continues being iconic
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker stays inside hero only — was fixed and blocked whole site on mobile */}
      <div className="absolute bottom-0 left-0 right-0 bg-red-700 py-2 overflow-hidden z-20 border-t-4 border-yellow-500">
        <div className="flex whitespace-nowrap animate-ticker">
          <span className="font-press text-[10px] sm:text-xs md:text-sm text-white px-4">{TICKER_TEXT}</span>
          <span className="font-press text-[10px] sm:text-xs md:text-sm text-white px-4">{TICKER_TEXT}</span>
        </div>
      </div>
    </section>
  );
}
