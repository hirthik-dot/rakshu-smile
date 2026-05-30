"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { AWARDS } from "@/lib/constants";
import { playDrumroll, playFanfare } from "@/lib/sounds";

export function AwardsCeremony() {
  const [revealed, setRevealed] = useState(0);

  const revealNext = () => {
    if (revealed < AWARDS.length) {
      playDrumroll();
      setTimeout(() => {
        playFanfare();
        setRevealed((r) => r + 1);
      }, 800);
    }
  };

  return (
    <section className="py-20 px-4 relative overflow-hidden" style={{ background: "linear-gradient(180deg, #1a0a0a 0%, #2d1810 50%, #1a0a0a 100%)" }}>
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-golden rounded-full"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
            transition={{ repeat: Infinity, duration: 2 + Math.random() * 2, delay: Math.random() * 2 }}
          />
        ))}
      </div>

      <h2 className="section-title text-golden relative z-10">
        🏆 FAKE AWARDS CEREMONY 🏆
      </h2>

      <motion.div
        animate={{ rotateY: 360 }}
        transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
        className="text-8xl text-center mb-8 relative z-10"
        style={{ transformStyle: "preserve-3d" }}
      >
        🏆
      </motion.div>

      <div className="max-w-xl mx-auto space-y-4 relative z-10">
        {AWARDS.slice(0, revealed).map((award, i) => (
          <motion.div
            key={award.title}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => playFanfare()}
            className="bg-gradient-to-r from-yellow-900/80 to-amber-800/80 p-4 rounded-lg border-2 border-golden cursor-pointer hover:scale-[1.02] transition-transform"
          >
            <p className="font-bangers text-xl text-golden">{award.emoji} {award.title}</p>
            <p className="font-caveat text-white text-lg">— {award.desc}</p>
          </motion.div>
        ))}
      </div>

      {revealed < AWARDS.length && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={revealNext}
          className="mx-auto mt-8 block px-8 py-4 bg-red-800 text-golden font-bangers text-xl rounded-full border-2 border-golden relative z-10"
        >
          🥁 REVEAL NEXT AWARD
        </motion.button>
      )}
    </section>
  );
}
