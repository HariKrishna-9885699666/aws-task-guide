"use client";
import { useEffect } from "react";

interface StepNavigationOptions {
  previous?: string;
  next?: string;
  navigate: (href: string) => void;
  toggleDone: () => void;
}

export function useStepNavigation({
  previous,
  next,
  navigate,
  toggleDone,
}: StepNavigationOptions): void {
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey ||
        event.shiftKey
      )
        return;
      if (document.querySelector("dialog[open]")) return;
      if (
        event.target instanceof Element &&
        event.target.closest(
          "input, textarea, select, pre, header, footer, [role='slider'], [role='spinbutton'], [role='combobox'], [role='listbox'], [role='tab'], [role='radio'], [role='menuitem'], [contenteditable]:not([contenteditable='false'])",
        )
      )
        return;
      if (event.key === "ArrowLeft" && previous) {
        event.preventDefault();
        navigate(previous);
      } else if (event.key === "ArrowRight" && next) {
        event.preventDefault();
        navigate(next);
      } else if (event.key.toLowerCase() === "d") {
        event.preventDefault();
        toggleDone();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [previous, next, navigate, toggleDone]);
}
