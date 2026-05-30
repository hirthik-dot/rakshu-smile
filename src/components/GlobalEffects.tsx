"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { POPUP_MESSAGES } from "@/lib/constants";
import Script from "next/script";

const EMOJIS = ["✨", "💛", "🌸", "😂", "🎉", "💖", "🌟", "🫶"];

type Props = {
  chaosMode?: boolean;
  particlesId?: string;
};

export function GlobalEffects({ chaosMode = false, particlesId = "particles-js" }: Props) {
  const [popup, setPopup] = useState<string | null>(null);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    setIsTouch(window.matchMedia("(hover: none) and (pointer: coarse)").matches);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setPopup(POPUP_MESSAGES[Math.floor(Math.random() * POPUP_MESSAGES.length)]);
      setTimeout(() => setPopup(null), 4000);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const init = () => {
      const particlesJS = (window as unknown as { particlesJS?: (id: string, config: object) => void })
        .particlesJS;
      if (!particlesJS) return;
      particlesJS(particlesId, {
        particles: {
          number: { value: isTouch ? 25 : 50 },
          color: { value: ["#FF6B6B", "#FFD93D", "#FFB6C1", "#98D8C8"] },
          shape: { type: "circle" },
          opacity: { value: 0.35 },
          size: { value: isTouch ? 3 : 4 },
          move: { enable: true, speed: 0.8, direction: "top" },
        },
        interactivity: {
          detect_on: "canvas",
          events: { onhover: { enable: !isTouch, mode: "repulse" } },
        },
      });
    };
    const t = setTimeout(init, 500);
    return () => clearTimeout(t);
  }, [particlesId, isTouch]);

  return (
    <>
      <div id={particlesId} className="fixed inset-0 pointer-events-none z-0 opacity-30 sm:opacity-40" />
      <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden hidden sm:block">
        {EMOJIS.map((emoji, i) => (
          <motion.span
            key={i}
            className="absolute text-2xl md:text-3xl select-none"
            style={{ left: `${(i * 13 + 5) % 95}%`, bottom: "-5%" }}
            animate={{
              y: [0, -900],
              x: [0, Math.sin(i) * 50],
              rotate: [0, 360],
            }}
            transition={{
              duration: 8 + i * 1.5,
              repeat: Infinity,
              delay: i * 0.8,
              ease: "linear",
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </div>

      <AnimatePresence>
        {popup && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            className="fixed z-[100] left-3 right-3 sm:left-auto sm:right-4 sm:max-w-xs bottom-[max(5rem,calc(env(safe-area-inset-bottom)+4.5rem))] sm:bottom-4 bg-white rounded-xl shadow-2xl border-4 border-coral p-3 sm:p-4 font-caveat text-base sm:text-lg"
          >
            <span className="text-[10px] font-press text-gray-500 block mb-1">NOTIFICATION</span>
            {popup}
          </motion.div>
        )}
      </AnimatePresence>

      {!isTouch && (
        <style jsx global>{`
          body {
            cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ctext y='18' font-size='18'%3E💛%3C/text%3E%3C/svg%3E")
                12 12, auto;
          }
          a,
          button,
          [role="button"] {
            cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ctext y='18' font-size='18'%3E💖%3C/text%3E%3C/svg%3E")
                12 12, pointer;
          }
        `}</style>
      )}

      {chaosMode && (
        <style jsx global>{`
          * {
            animation: wiggle 0.3s ease-in-out infinite !important;
          }
        `}</style>
      )}

      <Script src="https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js" strategy="afterInteractive" />
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js" strategy="afterInteractive" />
      <Script src="https://cdnjs.cloudflare.com/ajax/libs/howler/2.2.3/howler.min.js" strategy="afterInteractive" />
    </>
  );
}
