"use client";

// ─────────────────────────────────────────────────────────────
// src/hooks/useCursor.ts
// Manages the global cursor context state.
// ─────────────────────────────────────────────────────────────

import { useState, useCallback } from "react";

export type CursorState = "default" | "text" | "project" | "btn";

interface UseCursorReturn {
  cursorState: CursorState;
  setCursor: (state: CursorState) => void;
  resetCursor: () => void;
}

export function useCursor(): UseCursorReturn {
  const [cursorState, setCursorState] = useState<CursorState>("default");

  const setCursor = useCallback((state: CursorState) => {
    setCursorState(state);
  }, []);

  const resetCursor = useCallback(() => {
    setCursorState("default");
  }, []);

  return { cursorState, setCursor, resetCursor };
}
