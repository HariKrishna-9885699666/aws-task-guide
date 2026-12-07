"use client";

import { Dialog } from "./Dialog";
import { COPY } from "@/config/copy";

interface ConfirmModalProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  onConfirm: () => void;
  onClose: () => void;
}

export function ConfirmModal({
  open,
  title,
  description,
  confirmLabel = COPY.feedback.confirm,
  onConfirm,
  onClose,
}: ConfirmModalProps) {
  return (
    <Dialog open={open} title={title} onClose={onClose}>
      <p className="text-sm leading-relaxed text-slate-300">{description}</p>
      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <button type="button" onClick={onClose} className="button-secondary">
          {COPY.feedback.cancel}
        </button>
        <button
          type="button"
          onClick={() => {
            onConfirm();
            onClose();
          }}
          className="button-primary bg-rose-700 text-white hover:bg-rose-600"
        >
          {confirmLabel}
        </button>
      </div>
    </Dialog>
  );
}
