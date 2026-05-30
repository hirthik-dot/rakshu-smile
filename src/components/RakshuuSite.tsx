"use client";

import { useState, useCallback } from "react";
import { RAKSHUU_IMAGES, getImage } from "@/lib/rakshuu-images";
import { KonamiProvider } from "@/context/KonamiContext";
import { LoadingScreen } from "./LoadingScreen";
import { GlobalEffects } from "./GlobalEffects";
import { HeroSection } from "./HeroSection";
import { WantedPoster } from "./WantedPoster";
import { MemeFactory } from "./MemeFactory";
import { DramaticGallery } from "./DramaticGallery";
import { RakshuuBingo } from "./RakshuuBingo";
import { AwardsCeremony } from "./AwardsCeremony";
import { MoodScanner } from "./MoodScanner";
import { ChaosButtons } from "./ChaosButtons";
import { PolaroidScrapbook } from "./PolaroidScrapbook";
import { StarWarsCrawl } from "./StarWarsCrawl";
import { GifWall } from "./GifWall";
import { KonamiEasterEgg } from "./KonamiEasterEgg";
import { Footer } from "./Footer";

export function RakshuuSite() {
  const [loaded, setLoaded] = useState(false);
  const [chaosMode, setChaosMode] = useState(false);

  const images = RAKSHUU_IMAGES;

  const activateChaos = useCallback(() => {
    setChaosMode(true);
    setTimeout(() => setChaosMode(false), 5000);
  }, []);

  if (images.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center font-bangers text-2xl sm:text-4xl text-coral p-8 text-center">
        She&apos;s hiding 🙈 — add photos to /public/images/ and refresh!
      </div>
    );
  }

  return (
    <KonamiProvider>
      {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      {loaded && (
        <div className={chaosMode ? "chaos-mode" : ""}>
          <GlobalEffects chaosMode={chaosMode} />
          <KonamiEasterEgg images={images} />

          <main className="relative z-10 pb-0">
            <HeroSection heroImage={getImage(0)} />
            <WantedPoster image={getImage(1)} />
            <GifWall />
            <MemeFactory images={images} />
            <DramaticGallery images={images} />
            <RakshuuBingo />
            <AwardsCeremony />
            <MoodScanner images={images} />
            <ChaosButtons images={images} onChaosMode={activateChaos} />
            <PolaroidScrapbook images={images} />
            <StarWarsCrawl />
            <Footer />
          </main>
        </div>
      )}
    </KonamiProvider>
  );
}
