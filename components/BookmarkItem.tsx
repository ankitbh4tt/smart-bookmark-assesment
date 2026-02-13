"use client";

import type { Bookmark } from "@/types/bookmark";

type BookmarkItemProps = {
  bookmark: Bookmark;
  onDelete: (id: string) => void;
  isDeleting?: boolean;
};

export function BookmarkItem({
  bookmark,
  onDelete,
  isDeleting = false,
}: BookmarkItemProps) {
  const getDomain = (url: string) => {
    try {
      return new URL(url).hostname;
    } catch {
      return "";
    }
  };

  const domain = getDomain(bookmark.url);

  return (
    <div
      className={`
        group flex items-center gap-3.5 p-3.5 rounded-xl
        border border-white/4 bg-white/2
        hover:bg-white/5 hover:border-white/8
        transition-all duration-200 ease-out
        ${isDeleting ? "opacity-40 pointer-events-none" : ""}
      `}
      style={{
        animation: "fade-up 0.3s ease-out both",
      }}
    >
      {/* Favicon */}
      <a
        href={bookmark.url}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 flex items-center justify-center w-9 h-9 rounded-lg bg-white/4 border border-white/6 group-hover:border-white/10 transition-colors"
        tabIndex={-1}
        aria-hidden="true"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://www.google.com/s2/favicons?domain=${domain}&sz=64`}
          alt=""
          className="w-4 h-4 opacity-60 group-hover:opacity-90 transition-opacity"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      </a>

      {/* Text */}
      <a
        href={bookmark.url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 min-w-0 flex flex-col gap-0.5"
      >
        <span className="truncate text-[13px] font-medium text-zinc-200 group-hover:text-white transition-colors">
          {bookmark.title}
        </span>
        <span className="truncate text-[11px] text-zinc-600 group-hover:text-zinc-500 transition-colors font-mono">
          {domain || bookmark.url}
        </span>
      </a>

      {/* Delete */}
      <button
        onClick={() => onDelete(bookmark.id)}
        disabled={isDeleting}
        className="
          shrink-0 w-7 h-7 flex items-center justify-center rounded-md
          text-zinc-600 bg-transparent
          opacity-0 group-hover:opacity-100 focus-visible:opacity-100
          hover:text-red-400 hover:bg-red-500/10
          active:scale-[0.92]
          transition-all duration-150
          focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-500
        "
        aria-label={`Delete bookmark: ${bookmark.title}`}
      >
        {isDeleting ? (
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
        ) : (
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
