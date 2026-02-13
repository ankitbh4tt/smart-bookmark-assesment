"use client";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-14 px-6 text-center rounded-2xl border border-dashed border-white/6 bg-white/1.5">
      <div className="w-12 h-12 rounded-xl bg-white/4 border border-white/6 flex items-center justify-center mb-4">
        <svg
          className="w-5 h-5 text-zinc-600"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          strokeWidth="1.5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
          />
        </svg>
      </div>
      <h3 className="text-sm font-medium text-zinc-300 mb-1">
        No bookmarks yet
      </h3>
      <p className="text-xs text-zinc-600 max-w-[240px] leading-relaxed">
        Add your first link above. Bookmarks sync across all your devices
        in&nbsp;real&#8209;time.
      </p>
    </div>
  );
}
