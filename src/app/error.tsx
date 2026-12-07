"use client";
import { useEffect } from "react";
import { ErrorState } from "@/components/ui/ErrorState";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Route rendering failed", error);
  }, [error]);
  return <ErrorState onRetry={reset} />;
}
