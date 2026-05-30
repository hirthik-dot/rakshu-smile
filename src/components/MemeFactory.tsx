"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useSpring, animated } from "@react-spring/web";
import { MEME_CAPTIONS } from "@/lib/constants";
import { RakshuuImage } from "./RakshuuImage";
import { playBoing, playClick } from "@/lib/sounds";

type Props = { images: string[] };

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function MemeFactory({ images }: Props) {
  const [pairs, setPairs] = useState(() =>
    images.map((img, i) => ({
      img,
      caption: MEME_CAPTIONS[i % MEME_CAPTIONS.length],
    }))
  );
  const [shared, setShared] = useState<number | null>(null);
  const [shake, setShake] = useState(false);

  const spring = useSpring({
    transform: shake ? "rotate(5deg) scale(1.02)" : "rotate(0deg) scale(1)",
    config: { tension: 300, friction: 10 },
  });

  const randomize = useCallback(() => {
    playClick();
    setShake(true);
    setTimeout(() => setShake(false), 400);
    const shuffledImgs = shuffle(images);
    const shuffledCaps = shuffle([...MEME_CAPTIONS]);
    setPairs(
      images.map((_, i) => ({
        img: shuffledImgs[i % shuffledImgs.length],
        caption: shuffledCaps[i % shuffledCaps.length],
      }))
    );
    setShared(null);
  }, [images]);

  const handleMemeClick = (idx: number) => {
    playBoing();
    setShared(idx);
  };

  return (
    <section className="section-pad bg-gradient-to-b from-mint/30 to-warmcream">
      <h2 className="section-title text-gray-800">🏭 MEME FACTORY 🏭</h2>
      <p className="font-caveat text-center text-lg sm:text-xl mb-6 px-2">tap a meme. go on. do it.</p>

      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        onClick={randomize}
        className="mx-auto block mb-8 w-full max-w-xs px-6 py-4 bg-coral text-white font-bangers text-lg sm:text-xl rounded-full shadow-lg touch-manipulation"
      >
        🎲 RANDOMIZE CAPTIONS
      </motion.button>

      <animated.div style={spring} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 max-w-6xl mx-auto px-1">
        {pairs.map((pair, i) => (
          <motion.div
            key={`${pair.img}-${i}-${pair.caption.slice(0, 10)}`}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.03, rotate: Math.random() * 4 - 2 }}
            className="relative touch-manipulation rounded overflow-hidden shadow-xl border-2 sm:border-4 border-gray-800"
            onClick={() => handleMemeClick(i)}
          >
            <div className="relative aspect-square">
              <RakshuuImage src={pair.img} alt="Meme" fill />
            </div>
            <p
              className="absolute bottom-0 left-0 right-0 p-3 text-center font-black text-white text-sm md:text-base leading-tight"
              style={{
                textShadow:
                  "2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 0 0 8px #000",
                fontFamily: "Impact, Haettenschweiler, sans-serif",
              }}
            >
              {pair.caption}
            </p>
            {shared === i && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute inset-0 bg-black/60 flex items-center justify-center"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => {
                    playBoing();
                    alert("Sent to 847 people 😂");
                  }}
                  className="px-6 py-3 bg-golden font-bangers text-gray-900 rounded-lg text-lg hover:scale-105 transition-transform"
                >
                  SHARE THIS MEME
                </button>
              </motion.div>
            )}
          </motion.div>
        ))}
      </animated.div>
    </section>
  );
}
