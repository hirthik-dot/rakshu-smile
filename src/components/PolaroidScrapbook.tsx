"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import { POLAROID_CAPTIONS, POLAROID_JOKES } from "@/lib/constants";
import { RakshuuImage } from "./RakshuuImage";
import { playClick } from "@/lib/sounds";

type Props = { images: string[] };

export function PolaroidScrapbook({ images }: Props) {
  const [flipped, setFlipped] = useState<Set<number>>(new Set());

  const toggleFlip = (i: number) => {
    playClick();
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  };

  return (
    <section className="relative py-12 sm:py-16 px-3 sm:px-4 overflow-hidden bg-gradient-to-b from-[#8B6914] via-[#6B4423] to-[#3d2a1a]">
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {[...Array(12)].map((_, i) => (
          <span
            key={i}
            className="absolute text-xl sm:text-2xl"
            style={{ left: `${(i * 9) % 90}%`, top: `${(i * 11) % 85}%` }}
          >
            💡
          </span>
        ))}
      </div>

      <h2 className="font-pacifico text-3xl sm:text-4xl md:text-5xl text-center text-warmcream mb-3 relative z-10">
        📸 Polaroid Scrapbook 📸
      </h2>
      <p className="font-caveat text-center text-warmcream/90 text-lg mb-8 relative z-10">
        tap any polaroid for a secret joke on the back
      </p>

      <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10 place-items-center">
        {images.map((img, i) => {
          const rotation = (i % 5) * 3 - 6;
          const isFlipped = flipped.has(i);

          return (
            <Tilt
              key={img + i}
              tiltMaxAngleX={8}
              tiltMaxAngleY={8}
              scale={1.02}
              tiltEnable={typeof window !== "undefined" && window.innerWidth >= 768}
            >
              <motion.div
                className="w-full max-w-[160px] sm:max-w-[200px] cursor-pointer perspective-1000 touch-manipulation"
                style={{ transform: `rotate(${rotation}deg)` }}
                whileTap={{ scale: 0.97 }}
                onClick={() => toggleFlip(i)}
              >
                <div
                  className="relative w-full transition-transform duration-700 preserve-3d"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                  }}
                >
                  <div
                    className="bg-white p-2 sm:p-3 pb-8 sm:pb-10 shadow-2xl backface-hidden"
                    style={{ backfaceVisibility: "hidden" }}
                  >
                    <div className="relative aspect-square w-full overflow-hidden">
                      <RakshuuImage src={img} alt="Polaroid" fill />
                    </div>
                    <p className="font-caveat text-center text-gray-800 mt-2 text-sm sm:text-base leading-snug">
                      {POLAROID_CAPTIONS[i % POLAROID_CAPTIONS.length]}
                    </p>
                  </div>
                  <div
                    className="absolute inset-0 bg-warmcream p-3 flex items-center justify-center shadow-2xl border-4 border-coral min-h-[200px]"
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <p className="font-caveat text-base sm:text-lg text-center text-gray-800 leading-snug">
                      {POLAROID_JOKES[i % POLAROID_JOKES.length]}
                    </p>
                  </div>
                </div>
              </motion.div>
            </Tilt>
          );
        })}
      </div>

      {/* Bridge into Star Wars */}
      <div className="relative z-10 mt-10 mb-4 text-center px-4">
        <motion.div
          animate={{ opacity: [0.85, 1, 0.85], scale: [1, 1.02, 1] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
          className="inline-block rounded-2xl bg-black/40 border-2 border-golden/60 px-6 py-4"
        >
          <p className="font-bangers text-golden text-xl sm:text-2xl">
            Her story continues below ↓
          </p>
          <p className="font-caveat text-warmcream mt-2 text-base sm:text-lg">
            keep scrolling — Episode 1 awaits
          </p>
        </motion.div>
      </div>
    </section>
  );
}
