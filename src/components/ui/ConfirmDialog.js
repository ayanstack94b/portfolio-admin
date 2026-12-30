"use client";

import { LuTriangleAlert, LuX } from "react-icons/lu";

export default function ConfirmDialog({
  isOpen = false,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  onConfirm,
  onCancel,
  isLoading = false,
  variant = "danger",
}) {
  if (!isOpen) return null;

  const isDanger = variant === "danger";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#1C1511]/50 p-4 backdrop-blur-sm"
      onClick={(event) => {
        if (event.target === event.currentTarget && !isLoading) {
          onCancel?.();
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-message"
        className="w-full max-w-md rounded-2xl border border-[#382820]/10 bg-[#FDFBF9] p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between">
          <div
            className={`flex h-12 w-12 items-center justify-center rounded-xl ${
              isDanger
                ? "bg-red-100 text-red-600"
                : "bg-[#C66A35]/10 text-[#C66A35]"
            }`}
          >
            <LuTriangleAlert size={23} />
          </div>

          <button   
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-[#382820]/50 transition hover:bg-[#382820]/5 hover:text-[#382820] disabled:opacity-40"
          >
            <LuX size={18} />
          </button>
        </div>

        <h2
          id="confirm-dialog-title"
          className="mt-5 text-lg font-semibold text-[#382820]"
        >
          {title}
        </h2>

        <p
          id="confirm-dialog-message"
          className="mt-2 text-sm leading-relaxed text-[#382820]/60"
        >
          {message}
        </p>

        <div className="mt-7 flex justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="rounded-xl border border-[#382820]/15 px-4 py-2.5 text-sm font-medium text-[#382820]/70 transition hover:bg-[#382820]/5 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {cancelText}
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium text-white transition disabled:cursor-not-allowed disabled:opacity-60 ${
              isDanger
                ? "bg-red-600 hover:bg-red-700"
                : "bg-[#C66A35] hover:bg-[#A95427]"
            }`}
          >
            {isLoading && (
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            )}
            {isLoading ? "Please wait..." : confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
