"use client";

import { useState } from "react";

interface AvatarProps {
  src?: string;
  alt: string;
  initials: string;
  size?: "md" | "lg";
}

export function Avatar({ src, alt, initials, size = "lg" }: AvatarProps) {
  const [imgFailed, setImgFailed] = useState(false);

  const sizeClass =
    size === "lg"
      ? "h-20 w-20 sm:h-24 sm:w-24 rounded-2xl text-2xl"
      : "h-16 w-16 rounded-xl text-lg";

  if (!src || imgFailed) {
    return (
      <div
        aria-label={alt}
        className={`${sizeClass} flex shrink-0 items-center justify-center border border-zinc-200 bg-zinc-900 font-mono font-semibold tracking-tight text-white shadow-xs dark:border-zinc-700 dark:bg-zinc-100 dark:text-zinc-900`}
      >
        {initials}
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} relative shrink-0 overflow-hidden border border-zinc-200 bg-zinc-100 shadow-xs dark:border-zinc-800 dark:bg-zinc-900`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        onError={() => setImgFailed(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}
