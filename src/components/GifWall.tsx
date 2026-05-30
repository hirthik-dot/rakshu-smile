"use client";

import { motion } from "framer-motion";
import { GIPHY_GIFS } from "@/lib/constants";

export function GifWall() {
  return (
    <section className="section-pad bg-gradient-to-r from-coral/20 via-golden/20 to-mint/20">
      <h2 className="section-title text-gray-800">🎭 MEME SUPPORT GALLERY 🎭</h2>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2 sm:gap-3 max-w-6xl mx-auto">
        {GIPHY_GIFS.map((url, i) => (
          <motion.div
            key={url + i}
            whileTap={{ scale: 0.95 }}
            className="aspect-square rounded-lg overflow-hidden border-2 sm:border-4 border-white shadow-lg"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt="Reaction gif" className="w-full h-full object-cover" loading="lazy" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
