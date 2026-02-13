"use client";

import { useBookmarks } from "@/hooks/useBookmarks";
import BookmarkForm from "@/components/BookmarkForm";
import BookmarkList from "@/components/BookmarkList";
import LogoutButton from "@/components/LogoutButton";
import type { User } from "@supabase/supabase-js";

type DashboardProps = {
  user: User;
};

export default function Dashboard({ user }: DashboardProps) {
  const {
    bookmarks,
    loading,
    error,
    createBookmark,
    deleteBookmark,
    isSubmitting,
  } = useBookmarks(user.id);

  return (
    <>
      {/* ── Header bar ── */}
      <header className="sticky top-0 z-40 border-b border-white/6 bg-[#09090b]/80 backdrop-blur-xl">
        <div className="max-w-2xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-white/4 border border-white/6">
              <span className="text-sm font-semibold tracking-tight text-white">
                SB
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-semibold tracking-tight text-white leading-tight">
                Smart Bookmarks
              </span>
              <span className="text-[11px] text-zinc-500 leading-tight">
                {user.email}
              </span>
            </div>
          </div>
          <LogoutButton />
        </div>
      </header>

      {/* ── Content ── */}
      <div className="max-w-2xl mx-auto px-6 py-10 space-y-10">
        {/* Add Bookmark Section */}
        <section>
          <div className="rounded-2xl border border-white/6 bg-white/2 p-6 md:p-8">
            <h2 className="text-[15px] font-semibold text-zinc-200 mb-5 flex items-center gap-2.5">
              <span className="flex items-center justify-center w-6 h-6 rounded-md bg-blue-500/10 text-blue-400 text-xs font-bold">
                +
              </span>
              New Bookmark
            </h2>
            <BookmarkForm
              createBookmark={createBookmark}
              isSubmitting={isSubmitting}
              error={error}
            />
          </div>
        </section>

        {/* Bookmarks List Section */}
        <section>
          <div className="flex items-center justify-between mb-4 px-1">
            <h2 className="text-[15px] font-semibold text-zinc-200">
              Bookmarks
            </h2>
            <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 font-medium uppercase tracking-widest">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
              Live
            </div>
          </div>
          <BookmarkList
            bookmarks={bookmarks}
            loading={loading}
            error={error}
            deleteBookmark={deleteBookmark}
          />
        </section>
      </div>
    </>
  );
}
