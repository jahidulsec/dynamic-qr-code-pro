"use client";

import { useEffect, useState } from "react";

const INTERVAL_MS = 2800;

/**
 * Cycles through `words`, blurring each one in. Screen readers get `label` once instead of
 * a stream of changes, and reduced-motion users see the first word without animation.
 */
export function RotatingWord({ words, label }: { words: readonly string[]; label: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % words.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, [words.length]);

  return (
    <>
      <span className="sr-only">{label}</span>
      <span aria-hidden className="relative inline-block min-w-[3ch]">
        <span
          key={words[index]}
          className="inline-block text-primary animate-in duration-300 ease-out fade-in blur-in-sm slide-in-from-bottom-3"
        >
          {words[index]}
        </span>
      </span>
    </>
  );
}
