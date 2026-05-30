"use client";

import { useEffect, useState } from "react";
import Lottie from "lottie-react";

export function LottieHearts({ className = "" }: { className?: string }) {
  const [data, setData] = useState<object | null>(null);

  useEffect(() => {
    fetch("https://assets10.lottiefiles.com/packages/lf20_2glqweqs.json")
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData(null));
  }, []);

  if (!data) {
    return (
      <span className={`text-5xl inline-block ${className}`}>💛</span>
    );
  }

  return <Lottie animationData={data} loop className={className} />;
}
