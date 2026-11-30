"use client";
import { useEffect } from "react";
import { pop } from "@/lib/sfx";

/** Plays a soft pop whenever a link, button or form control is pressed. */
export function ClickSound() {
  useEffect(() => {
    const onDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      if ((e.target as Element | null)?.closest?.("a, button, summary, label, [role='button']")) pop();
    };
    window.addEventListener("pointerdown", onDown, { capture: true });
    return () => window.removeEventListener("pointerdown", onDown, { capture: true });
  }, []);
  return null;
}
