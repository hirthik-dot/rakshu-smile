"use client";

import Image from "next/image";
import { PLACEHOLDER } from "@/lib/rakshuu-images";

type Props = {
  src: string;
  alt?: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
};

export function RakshuuImage({ src, alt = "Rakshuu", className = "", fill, width, height, priority }: Props) {
  if (!src) {
    return (
      <div className={`flex items-center justify-center bg-softpink/30 text-2xl font-caveat ${className}`}>
        {PLACEHOLDER}
      </div>
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={`object-cover ${className}`}
        unoptimized
        priority={priority}
        sizes="100vw"
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 400}
      height={height ?? 400}
      className={`object-cover ${className}`}
      unoptimized
      priority={priority}
    />
  );
}
