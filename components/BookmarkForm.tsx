"use client";

import { useState, useRef, useEffect } from "react";
import { ErrorAlert } from "./ErrorAlert";
import { validateUrl } from "@/lib/validators";

type BookmarkFormProps = {
  createBookmark: (title: string, url: string) => Promise<boolean>;
  isSubmitting: boolean;
  error: Error | null;
};

export default function BookmarkForm({
  createBookmark,
  isSubmitting,
  error,
}: BookmarkFormProps) {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [urlError, setUrlError] = useState<string | null>(null);
  const titleInputRef = useRef<HTMLInputElement>(null);

  // Auto-focus title input on mount
  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  const handleUrlBlur = () => {
    if (url.trim() && !validateUrl(url)) {
      setUrlError("Please enter a valid URL (e.g., https://example.com)");
    } else {
      setUrlError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !url.trim()) return;

    if (!validateUrl(url)) {
      setUrlError("Please enter a valid URL");
      return;
    }

    const success = await createBookmark(title, url);

    if (success) {
      setTitle("");
      setUrl("");
      setUrlError(null);
      titleInputRef.current?.focus();
    }
  };

  const isDisabled = isSubmitting || !title.trim() || !url.trim() || !!urlError;

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-5">
      {error && (
        <ErrorAlert error={error} onDismiss={() => {}} autoDismiss={5000} />
      )}

      {/* Title field */}
      <div className="space-y-2">
        <label
          htmlFor="title"
          className="block text-[11px] font-medium text-zinc-500 uppercase tracking-widest"
        >
          Title
        </label>
        <input
          ref={titleInputRef}
          id="title"
          type="text"
          placeholder="My awesome link"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isSubmitting}
          className="
            w-full px-4 py-2.5 rounded-lg text-sm text-white
            bg-white/3 border border-white/6
            placeholder:text-zinc-600
            hover:border-white/10
            focus:border-blue-500/50 focus:bg-white/5 focus:outline-none focus:ring-1 focus:ring-blue-500/30
            disabled:opacity-40 disabled:cursor-not-allowed
            transition-all duration-150
          "
          aria-label="Bookmark title"
        />
      </div>

      {/* URL field */}
      <div className="space-y-2">
        <label
          htmlFor="url"
          className="block text-[11px] font-medium text-zinc-500 uppercase tracking-widest"
        >
          URL
        </label>
        <input
          id="url"
          type="url"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            if (urlError) setUrlError(null);
          }}
          onBlur={handleUrlBlur}
          disabled={isSubmitting}
          className={`
            w-full px-4 py-2.5 rounded-lg text-sm text-white font-mono
            bg-white/3 border
            placeholder:text-zinc-600
            hover:border-white/10
            focus:border-blue-500/50 focus:bg-white/5 focus:outline-none focus:ring-1 focus:ring-blue-500/30
            disabled:opacity-40 disabled:cursor-not-allowed
            transition-all duration-150
            ${urlError ? "border-red-500/40 bg-red-500/4" : "border-white/6"}
          `}
          aria-label="Bookmark URL"
          aria-invalid={!!urlError}
          aria-describedby={urlError ? "url-error" : undefined}
        />
        {urlError && (
          <p
            id="url-error"
            className="text-[11px] text-red-400/90 flex items-center gap-1.5 pl-0.5"
            role="alert"
          >
            <span className="inline-block w-1 h-1 rounded-full bg-red-400 shrink-0" />
            {urlError}
          </p>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isDisabled}
        className="
          w-full px-4 py-2.5 rounded-lg text-sm font-medium
          bg-blue-600 text-white
          hover:bg-blue-500
          active:scale-[0.98]
          disabled:opacity-30 disabled:cursor-not-allowed disabled:active:scale-100
          transition-all duration-150 ease-out
          shadow-[0_1px_2px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.1)]
          hover:shadow-[0_4px_12px_rgba(59,130,246,0.25),inset_0_1px_0_rgba(255,255,255,0.15)]
          focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400
        "
        aria-busy={isSubmitting}
      >
        {isSubmitting ? (
          <span className="inline-flex items-center justify-center gap-2">
            <svg
              className="animate-spin h-3.5 w-3.5"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              />
            </svg>
            Adding…
          </span>
        ) : (
          "Add Bookmark"
        )}
      </button>

      <p className="text-[10px] text-zinc-600 text-center select-none">
        Press{" "}
        <kbd className="font-mono px-1.5 py-0.5 rounded bg-white/4 border border-white/6 text-zinc-400 text-[10px]">
          ↵
        </kbd>{" "}
        to submit
      </p>
    </form>
  );
}
