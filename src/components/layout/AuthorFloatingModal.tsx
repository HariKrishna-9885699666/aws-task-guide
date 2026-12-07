"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import { Dialog } from "@/components/ui/Dialog";
import { LoadingState } from "@/components/ui/LoadingState";
import { AUTHOR } from "@/config/author";
import { COPY } from "@/config/copy";

const AuthorProfile = dynamic(
  () => import("@/components/features/author/AuthorProfile"),
  { loading: () => <LoadingState /> },
);

export function AuthorFloatingModal() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-label={COPY.author.about}
        onClick={() => setOpen(true)}
        className="min-h-11 text-xs text-slate-400 underline underline-offset-4 hover:text-slate-100 sm:min-h-8"
      >
        {COPY.author.about}
      </button>
      <Dialog open={open} title={AUTHOR.name} onClose={() => setOpen(false)}>
        {open && <AuthorProfile />}
      </Dialog>
    </>
  );
}
