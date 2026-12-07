"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { COPY } from "@/config/copy";

export function useClipboard() {
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);
  const copy = useCallback(async (text: string) => {
    if (timer.current) clearTimeout(timer.current);
    setCopied(false);
    setError(null);
    try {
      await navigator.clipboard.writeText(text);
      if (!mounted.current) return;
      setCopied(true);
      timer.current = setTimeout(() => setCopied(false), 1800);
    } catch {
      if (mounted.current) setError(COPY.feedback.copyError);
    }
  }, []);
  return { copied, error, copy };
}
