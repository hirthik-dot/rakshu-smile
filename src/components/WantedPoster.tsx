"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { WANTED_CRIMES } from "@/lib/constants";
import { RakshuuImage } from "./RakshuuImage";
import { playStamp } from "@/lib/sounds";

type Props = { image: string };

export function WantedPoster({ image }: Props) {
  const [stamped, setStamped] = useState(false);

  const handleStamp = () => {
    if (!stamped) {
      playStamp();
      setStamped(true);
    }
  };

  return (
    <section className="section-pad bg-amber-100">
      <h2 className="section-title text-amber-900">
        🚨 WANTED 🚨
      </h2>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-md mx-auto relative touch-manipulation px-2"
        onClick={handleStamp}
      >
        <div
          className="p-8 rounded shadow-2xl border-8 border-amber-800 relative overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #d4a574 0%, #c49a6c 50%, #b8906a 100%)",
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        >
          <h3 className="font-bangers text-3xl text-center text-amber-950 mb-2">WANTED</h3>
          <p className="font-caveat text-center text-amber-900 mb-4">
            DEAD OR ALIVE (preferably alive and smiling)
          </p>
          <div className="relative w-48 h-56 mx-auto mb-4 sepia">
            <RakshuuImage src={image} alt="Wanted Rakshuu" fill className="sepia contrast-110" />
          </div>
          <ul className="space-y-2 mb-4">
            {WANTED_CRIMES.map((crime, i) => (
              <motion.li
                key={crime}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="font-caveat text-amber-950 text-sm md:text-base"
              >
                ✦ {crime}
              </motion.li>
            ))}
          </ul>
          <p className="font-bangers text-center text-xl text-amber-950">
            REWARD: 1 Hundred Americans + unlimited Limon ☕
          </p>
          <p className="font-caveat text-center text-sm text-amber-800 mt-2">
            (tap poster to stamp CAPTURED)
          </p>

          {stamped && (
            <motion.div
              initial={{ scale: 3, rotate: -20, opacity: 0 }}
              animate={{ scale: 1, rotate: -12, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <span className="font-bangers text-6xl text-red-700 border-8 border-red-700 px-6 py-2 rotate-[-12deg] opacity-90">
                CAPTURED
              </span>
            </motion.div>
          )}
        </div>
      </motion.div>
    </section>
  );
}
