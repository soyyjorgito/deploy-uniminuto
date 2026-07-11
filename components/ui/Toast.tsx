"use client";

import { AlertCircle, CheckCircle2, X } from "lucide-react";

export type ToastVariant = "success" | "error";

type ToastProps = {
  variant: ToastVariant;
  message: string;
  onClose: () => void;
};

export default function Toast({ variant, message, onClose }: ToastProps) {
  const isSuccess = variant === "success";
  const Icon = isSuccess ? CheckCircle2 : AlertCircle;

  return (
    <div
      role={isSuccess ? "status" : "alert"}
      aria-live={isSuccess ? "polite" : "assertive"}
      className={`animate-toast-in fixed bottom-6 right-6 z-50 flex max-w-sm items-start gap-3 rounded-xl border px-4 py-3 shadow-[0_8px_28px_rgba(0,0,0,0.16)] ${
        isSuccess
          ? "border-brand-green/30 bg-white text-brand-green-dark"
          : "border-red-500/30 bg-white text-red-600"
      }`}
    >
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden="true" />
      <p className="text-sm font-medium text-neutral-800">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Cerrar notificación"
        className="ml-1 shrink-0 rounded-md p-0.5 text-neutral-400 transition-colors hover:text-neutral-700"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}
