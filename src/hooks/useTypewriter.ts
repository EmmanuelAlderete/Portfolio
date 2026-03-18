"use client";

// ─────────────────────────────────────────────────────────────
// src/hooks/useTypewriter.ts
// Cycles through an array of strings with a typewriter effect.
// ─────────────────────────────────────────────────────────────

import { useEffect, useState } from "react";

interface UseTypewriterOptions {
  words: string[];
  /** ms to wait before starting (after page load) */
  startDelay?: number;
  /** ms per character when typing */
  typeSpeed?: number;
  /** ms per character when deleting */
  deleteSpeed?: number;
  /** ms to wait at full word before deleting */
  pauseAt?: number;
  /** ms to wait after full deletion before next word */
  pauseAfter?: number;
}

export function useTypewriter({
  words,
  startDelay = 2300,
  typeSpeed = 70,
  deleteSpeed = 35,
  pauseAt = 2000,
  pauseAfter = 350,
}: UseTypewriterOptions): string {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [started, setStarted] = useState(false);

  // Initial delay before typing begins
  useEffect(() => {
    const t = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(t);
  }, [startDelay]);

  useEffect(() => {
    if (!started || words.length === 0) return;

    const currentWord = words[wordIndex % words.length];

    let delay: number;

    if (!deleting) {
      if (charIndex < currentWord.length) {
        delay = typeSpeed;
        const t = setTimeout(() => {
          setText(currentWord.slice(0, charIndex + 1));
          setCharIndex((c) => c + 1);
        }, delay);
        return () => clearTimeout(t);
      } else {
        delay = pauseAt;
        const t = setTimeout(() => setDeleting(true), delay);
        return () => clearTimeout(t);
      }
    } else {
      if (charIndex > 0) {
        delay = deleteSpeed;
        const t = setTimeout(() => {
          setText(currentWord.slice(0, charIndex - 1));
          setCharIndex((c) => c - 1);
        }, delay);
        return () => clearTimeout(t);
      } else {
        delay = pauseAfter;
        const t = setTimeout(() => {
          setDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
        }, delay);
        return () => clearTimeout(t);
      }
    }
  }, [started, text, charIndex, deleting, wordIndex, words, typeSpeed, deleteSpeed, pauseAt, pauseAfter]);

  return text;
}
