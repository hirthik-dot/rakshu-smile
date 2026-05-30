"use client";

import { motion } from "framer-motion";
import { GALLERY_TITLES } from "@/lib/constants";
import { RakshuuImage } from "./RakshuuImage";
import { playClick } from "@/lib/sounds";

type Props = { images: string[] };

const animations = [
  { initial: { rotateY: 90, opacity: 0 }, animate: { rotateY: 0, opacity: 1 }, label: "coin" },
  { initial: { y: -500, opacity: 0 }, animate: { y: 0, opacity: 1 }, label: "drop" },
  { initial: { scale: 0, opacity: 0 }, animate: { scale: 1, opacity: 1 }, label: "spotlight" },
  { initial: { scale: 2, opacity: 0, filter: "brightness(3)" }, animate: { scale: 1, opacity: 1, filter: "brightness(1)" }, label: "vs" },
  { initial: { scale: 0.01, opacity: 0 }, animate: { scale: 1, opacity: 1 }, label: "zoom" },
  { initial: { x: -200, rotate: -180, opacity: 0 }, animate: { x: 0, rotate: 0, opacity: 1 }, label: "spin" },
];

export function DramaticGallery({ images }: Props) {
  const galleryImages = images.slice(0, Math.max(6, Math.min(images.length, 8)));

  return (
    <section className="section-pad bg-gray-900">
      <h2 className="section-title text-golden mb-10 sm:mb-16">
        🎬 DRAMATIC ENTRANCE GALLERY 🎬
      </h2>
      <div className="max-w-4xl mx-auto space-y-16 sm:space-y-24 px-2">
        {galleryImages.map((img, i) => {
          const anim = animations[i % animations.length];
          const title = GALLERY_TITLES[i % GALLERY_TITLES.length];
          const isVs = anim.label === "vs";
          const isSpotlight = anim.label === "spotlight";

          return (
            <motion.div
              key={img + i}
              initial={anim.initial}
              whileInView={anim.animate}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ type: "spring", stiffness: 80, damping: 12, delay: 0.1 }}
              onClick={() => playClick()}
              className="relative cursor-pointer"
            >
              {isVs && (
                <motion.div
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="absolute inset-0 bg-white z-10 pointer-events-none"
                />
              )}
              {isVs && (
                <div className="absolute -top-8 left-0 right-0 flex justify-between font-bangers text-3xl text-red-500 z-20">
                  <span>RAKSHUU</span>
                  <span className="text-yellow-400">VS</span>
                  <span>BORING</span>
                </div>
              )}
              {isSpotlight && (
                <div
                  className="absolute inset-0 pointer-events-none z-10"
                  style={{
                    background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.85) 70%)",
                  }}
                />
              )}
              <div className="relative aspect-[4/3] max-w-lg mx-auto rounded-lg overflow-hidden border-4 border-golden shadow-2xl shadow-golden/30">
                <RakshuuImage src={img} alt={title} fill />
              </div>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="font-pacifico text-3xl md:text-4xl text-center text-softpink mt-6"
              >
                {title}
              </motion.p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
