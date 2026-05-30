export const KONAMI_SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
] as const;

export type KonamiCode = (typeof KONAMI_SEQUENCE)[number];

export type MobileKonamiKey = "up" | "down" | "left" | "right" | "b" | "a";

export const MOBILE_TO_CODE: Record<MobileKonamiKey, KonamiCode> = {
  up: "ArrowUp",
  down: "ArrowDown",
  left: "ArrowLeft",
  right: "ArrowRight",
  b: "KeyB",
  a: "KeyA",
};

export const KONAMI_LABELS = ["↑", "↑", "↓", "↓", "←", "→", "←", "→", "B", "A"] as const;

export function advanceKonami(
  currentIndex: number,
  input: KonamiCode
): { nextIndex: number; completed: boolean } {
  const expected = KONAMI_SEQUENCE[currentIndex];
  if (input === expected) {
    const next = currentIndex + 1;
    if (next === KONAMI_SEQUENCE.length) {
      return { nextIndex: 0, completed: true };
    }
    return { nextIndex: next, completed: false };
  }
  return {
    nextIndex: input === KONAMI_SEQUENCE[0] ? 1 : 0,
    completed: false,
  };
}
