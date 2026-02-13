"use client";

import { useRef, useEffect, useCallback } from "react";

type ErrorAlertProps = {
  error: Error | null;
  onDismiss?: () => void;
  autoDismiss?: number;
};

export function ErrorAlert({
  error,
  onDismiss,
  autoDismiss = 5000,
}: ErrorAlertProps) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const dismiss = useCallback(() => {
    onDismiss?.();
  }, [onDismiss]);

  useEffect(() => {
    if (!error || autoDismiss <= 0) return;

    timerRef.current = setTimeout(dismiss, autoDismiss);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [error, dismiss, autoDismiss]);

  if (!error) return null;

  return (
    <div
      className="flex items-start gap-3 p-3.5 rounded-xl bg-red-500/8 border border-red-500/15 text-sm"
      role="alert"
      style={{ animation: "fade-up 0.2s ease-out both" }}
    >
      <div className="shrink-0 text-red-400/80 mt-0.5">
        <svg
          className="w-4 h-4"
          fill="currentColor"
          viewBox="0 0 20 20"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
            clipRule="evenodd"
          />
        </svg>
      </div>
      <p className="flex-1 text-[13px] text-red-300/90 font-medium leading-snug">
        {error.message}
      </p>
      {onDismiss && (
        <button
          onClick={dismiss}
          className="shrink-0 text-red-400/60 hover:text-red-300 transition-colors p-0.5 rounded-md hover:bg-red-500/10"
          aria-label="Dismiss error"
        >
          <svg
            className="w-4 h-4"
            fill="currentColor"
            viewBox="0 0 20 20"
            aria-hidden="true"
          >
            <path
              fillRule="evenodd"
              d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
    </div>
  );
}
