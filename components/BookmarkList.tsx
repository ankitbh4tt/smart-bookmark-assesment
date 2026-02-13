"use client";

import { useState, useCallback } from "react";
import { BookmarkItem } from "./BookmarkItem";
import { EmptyState } from "./EmptyState";
import { ErrorAlert } from "./ErrorAlert";
import type { Bookmark } from "@/types/bookmark";

type BookmarkListProps = {
  bookmarks: Bookmark[];
  loading: boolean;
  error: Error | null;
  deleteBookmark: (id: string) => Promise<boolean>;
};

export default function BookmarkList({
  bookmarks,
  loading,
  error,
  deleteBookmark,
}: BookmarkListProps) {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [localError, setLocalError] = useState<Error | null>(null);

  const handleDelete = useCallback(
    async (id: string) => {
      try {
        setDeletingId(id);
        setLocalError(null);
        const success = await deleteBookmark(id);
        if (!success) {
          throw new Error("Failed to delete bookmark");
        }
      } catch (err) {
        const error =
          err instanceof Error ? err : new Error("Failed to delete bookmark");
        setLocalError(error);
      } finally {
        setDeletingId(null);
      }
    },
    [deleteBookmark],
  );

  if (loading) {
    return (
      <div className="space-y-2.5">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-[58px] rounded-xl bg-white/2 border border-white/4"
            style={{
              animation: `shimmer 1.5s ease-in-out ${i * 0.15}s infinite`,
            }}
          />
        ))}
      </div>
    );
  }

  if (bookmarks.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="space-y-3">
      {localError && (
        <ErrorAlert
          error={localError}
          onDismiss={() => setLocalError(null)}
          autoDismiss={5000}
        />
      )}
      {error && (
        <ErrorAlert error={error} onDismiss={() => {}} autoDismiss={0} />
      )}

      <div
        className="space-y-2"
        role="region"
        aria-label="Bookmarks list"
        aria-live="polite"
      >
        {bookmarks.map((bookmark) => (
          <BookmarkItem
            key={bookmark.id}
            bookmark={bookmark}
            onDelete={handleDelete}
            isDeleting={deletingId === bookmark.id}
          />
        ))}
      </div>

      <p className="text-[11px] text-zinc-600 text-center pt-2 select-none">
        {bookmarks.length} bookmark{bookmarks.length !== 1 ? "s" : ""}
      </p>
    </div>
  );
}
