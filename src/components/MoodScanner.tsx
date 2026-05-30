"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { RakshuuImage } from "./RakshuuImage";
import { playClick, playSqueak } from "@/lib/sounds";

type Props = { images: string[] };

const SCAN_STEPS = [
  "Analyzing cuteness levels...",
  "Detecting smile frequency...",
  "Calculating vibe...",
  "Cross-referencing Tamil auntie approval...",
  "Running charm overflow check...",
];

const RESULT = {
  cuteness: "99.97% (DANGEROUS)",
  smile: "OVER 9000",
  vibe: "✅ IMMACULATE",
  threat: "HIGH (to hearts)",
  diagnosis: "Chronically adorable, no known cure",
  recommendation: "Immediate hugs required",
};

export function MoodScanner({ images }: Props) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [scanning, setScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);
  const [result, setResult] = useState(false);
  const [scanLine, setScanLine] = useState(0);

  useEffect(() => {
    if (!scanning) return;
    const lineInterval = setInterval(() => setScanLine((l) => (l + 2) % 100), 30);
    return () => clearInterval(lineInterval);
  }, [scanning]);

  const runScan = useCallback(() => {
    playClick();
    setScanning(true);
    setResult(false);
    setProgress(0);
    setStep(0);

    let p = 0;
    const interval = setInterval(() => {
      p += 4;
      setProgress(p);
      setStep(Math.floor(p / 20));
      if (p >= 100) {
        clearInterval(interval);
        playSqueak();
        setScanning(false);
        setResult(true);
      }
    }, 120);
  }, []);

  useEffect(() => {
    const cycle = setInterval(() => {
      if (!scanning && !result) {
        setPhotoIndex((i) => (i + 1) % images.length);
      }
    }, 3000);
    return () => clearInterval(cycle);
  }, [images.length, scanning, result]);

  return (
    <section className="section-pad bg-gray-950">
      <h2 className="font-press text-lg sm:text-2xl md:text-3xl text-center text-green-400 mb-6 sm:mb-8 px-2">
        &gt; MOOD_SCANNER.exe
      </h2>

      <div className="max-w-lg mx-auto border-2 border-green-500 rounded-lg p-4 sm:p-6 bg-black/80 font-press text-green-400 text-sm sm:text-base">
        <div className="relative aspect-square mb-4 border border-green-500 overflow-hidden">
          <RakshuuImage src={images[photoIndex]} alt="Scan target" fill />
          {scanning && (
            <motion.div
              className="absolute left-0 right-0 h-1 bg-green-400 shadow-[0_0_20px_#4ade80]"
              style={{ top: `${scanLine}%` }}
            />
          )}
          <div className="absolute inset-0 pointer-events-none bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,255,0,0.03)_2px,rgba(0,255,0,0.03)_4px)]" />
        </div>

        {scanning && (
          <div className="mb-4">
            <div className="h-2 bg-green-900 rounded overflow-hidden mb-2">
              <div className="h-full bg-green-400 transition-all" style={{ width: `${progress}%` }} />
            </div>
            <p className="text-xs animate-pulse">{SCAN_STEPS[step % SCAN_STEPS.length]}</p>
          </div>
        )}

        {result && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2 text-sm">
            <p>CUTENESS LEVEL: {RESULT.cuteness}</p>
            <p>SMILE POWER: {RESULT.smile}</p>
            <p>VIBE CHECK: {RESULT.vibe}</p>
            <p>THREAT LEVEL: {RESULT.threat}</p>
            <p>DIAGNOSIS: {RESULT.diagnosis}</p>
            <p className="text-golden">RECOMMENDATION: {RESULT.recommendation}</p>
          </motion.div>
        )}

        <div className="flex gap-2 mt-4">
          <button
            onClick={runScan}
            disabled={scanning}
            className="flex-1 py-2 border border-green-500 hover:bg-green-500/20 disabled:opacity-50 text-sm"
          >
            [SCAN]
          </button>
          <button
            onClick={() => setPhotoIndex((i) => (i + 1) % images.length)}
            className="flex-1 py-2 border border-green-500 hover:bg-green-500/20 text-sm"
          >
            [NEXT_PHOTO]
          </button>
        </div>
      </div>
    </section>
  );
}
