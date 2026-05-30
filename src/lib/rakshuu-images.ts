// Auto-generated — do not edit manually
export const RAKSHUU_IMAGES: string[] = [
  "/images/Whatpp%20Image%202026-05-30%20at%204.26.45%20PM.jpeg",
  "/images/WhatsAp%20Image%202026-05-30%20at%204.26.45%20PM.jpeg",
  "/images/WhatsApp%20Imag2026-05-30%20at%204.26.44%20PM.jpeg",
  "/images/WhatsApp%20Image%202026-05-15%20at%206.36.25%20PM%20(1).jpeg",
  "/images/WhatsApp%20Image%202026-05-15%20at%206.36.25%20PM.jpeg",
  "/images/WhatsApp%20Image%202026-05-15%20at%206.36.26%20PM%20(1).jpeg",
  "/images/WhatsApp%20Image%202026-05-15%20at%206.36.26%20PM%20(2).jpeg",
  "/images/WhatsApp%20Image%202026-05-15%20at%206.36.26%20PM.jpeg",
  "/images/WhatsApp%20Image%202026-05-15%20at%206.36.27%20PM%20(1).jpeg",
  "/images/WhatsApp%20Image%202026-05-15%20at%206.36.27%20PM%20(2).jpeg",
  "/images/WhatsApp%20Image%202026-05-15%20at%206.36.27%20PM.jpeg",
  "/images/WhatsApp%20Image%202026-05-15%20at%206.36.28%20PM%20(1).jpeg",
  "/images/WhatsApp%20Image%202026-05-15%20at%206.36.28%20PM.jpeg",
  "/images/WhatsApp%20Image%202026-05-15%20at%206.36.29%20PM.jpeg",
  "/images/WhatsApp%20Image%202026-05-30%20at%204.245%20PM.jpeg",
  "/images/WhatsApp%20Image%202026-05-30%20at%204.26.4%20PM.jpeg",
  "/images/WhatsApp%20Image%202026-05-30%20at%204.26.44%20PM.jpeg"
];

export const PLACEHOLDER = "She's hiding 🙈";

export function getImage(index: number): string {
  if (RAKSHUU_IMAGES.length === 0) return "";
  return RAKSHUU_IMAGES[index % RAKSHUU_IMAGES.length];
}

export function getImageCount(): number {
  return RAKSHUU_IMAGES.length;
}
