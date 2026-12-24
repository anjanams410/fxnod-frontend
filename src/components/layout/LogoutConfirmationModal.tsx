"use client";

import { createPortal } from "react-dom";

interface LogoutConfirmationModalProps {
  isOpen: boolean;
  isPending: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function LogoutConfirmationModal({
  isOpen,
  isPending,
  onClose,
  onConfirm,
}: LogoutConfirmationModalProps) {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 cursor-default bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        disabled={isPending}
        aria-label="Cancel logout"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="logout-confirmation-title"
        aria-describedby="logout-confirmation-description"
        className="relative w-full max-w-md rounded-2xl border border-line bg-panel shadow-xl"
      >
        <div className="space-y-2 p-5 sm:p-6">
          <h2 id="logout-confirmation-title" className="text-lg font-semibold text-white">
            Log out of FXNOD?
          </h2>
          <p id="logout-confirmation-description" className="text-sm leading-relaxed text-ink-3">
            You will be signed out of your account on this device.
          </p>
        </div>
        <div className="flex items-center justify-end gap-3 border-t border-line px-5 py-4 sm:px-6">
          <button
            type="button"
            className="h-10 rounded-lg px-4 text-sm text-ink-3 transition-colors hover:text-white disabled:opacity-50"
            onClick={onClose}
            disabled={isPending}
          >
            Cancel
          </button>
          <button
            type="button"
            className="h-10 rounded-lg bg-red-500 px-4 text-sm font-medium text-white transition-colors hover:bg-red-400 disabled:cursor-not-allowed disabled:opacity-50"
            onClick={onConfirm}
            disabled={isPending}
          >
            {isPending ? "Logging out..." : "Log out"}
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
