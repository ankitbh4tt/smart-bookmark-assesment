"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { supabase } from "@/lib/supabase";
import type { Bookmark } from "@/types/bookmark";
import { RealtimeChannel } from "@supabase/supabase-js";

export function useBookmarks(userId: string) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const channelRef = useRef<RealtimeChannel | null>(null);

  const fetchBookmarks = useCallback(async () => {
    try {
      setLoading(true);
      const { data, error: fetchError } = await supabase
        .from("bookmarks")
        .select("*")
        .eq("user_id", userId)
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;
      setBookmarks(data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error("Failed to fetch bookmarks"),
      );
    } finally {
      setLoading(false);
    }
  }, [userId]);

  const createBookmark = useCallback(
    async (title: string, url: string): Promise<boolean> => {
      try {
        setIsSubmitting(true);
        setError(null);

        const { error: insertError } = await supabase.from("bookmarks").insert({
          title: title.trim(),
          url: url.trim(),
          user_id: userId,
        });

        if (insertError) throw insertError;
        return true;
      } catch (err) {
        setError(
          err instanceof Error ? err : new Error("Failed to create bookmark"),
        );
        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [userId],
  );

  const deleteBookmark = useCallback(
    async (id: string): Promise<boolean> => {
      try {
        const { error: deleteError } = await supabase
          .from("bookmarks")
          .delete()
          .eq("id", id)
          .eq("user_id", userId);

        if (deleteError) throw deleteError;
        return true;
      } catch (err) {
        setError(
          err instanceof Error ? err : new Error("Failed to delete bookmark"),
        );
        return false;
      }
    },
    [userId],
  );

  useEffect(() => {
    if (!userId) return;

    fetchBookmarks();

    const channel = supabase
      .channel(`bookmarks:${userId}`)
      .on(
        "postgres_changes",
        {
          event: "INSERT",
          schema: "public",
          table: "bookmarks",
          filter: `user_id=eq.${userId}`,
        },
        (payload) => {
          setBookmarks((prev) => [payload.new as Bookmark, ...prev]);
        },
      )
      .on(
        "postgres_changes",
        {
          event: "DELETE",
          schema: "public",
          table: "bookmarks",
        },
        (payload) => {
          setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id));
        },
      )
      .subscribe();

    channelRef.current = channel;

    return () => {
      if (channelRef.current) {
        supabase.removeChannel(channelRef.current);
      }
    };
  }, [userId, fetchBookmarks]);

  return {
    bookmarks,
    loading,
    error,
    isSubmitting,
    createBookmark,
    deleteBookmark,
  };
}
