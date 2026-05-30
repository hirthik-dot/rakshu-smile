"use client";

import confetti from "canvas-confetti";

export function fireConfetti(options?: confetti.Options) {
  confetti({
    particleCount: 100,
    spread: 70,
    origin: { y: 0.6 },
    colors: ["#FF6B6B", "#FFD93D", "#FFB6C1", "#98D8C8", "#FFF5E6"],
    ...options,
  });
}

export function fireConfettiCannon() {
  const duration = 3000;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: ["#FF6B6B", "#FFD93D", "#FFB6C1"],
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: ["#98D8C8", "#FFD93D", "#FF6B6B"],
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}

export function fireExplosion() {
  confetti({
    particleCount: 200,
    spread: 160,
    startVelocity: 45,
    origin: { y: 0.5 },
    colors: ["#FF6B6B", "#FFD93D", "#FFB6C1", "#98D8C8"],
  });
}
