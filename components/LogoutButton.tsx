"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export default function LogoutButton() {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { signOut } = useAuth();

  const handleLogout = async () => {
    try {
      setIsLoading(true);
      await signOut();
      router.refresh();
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <button
      onClick={handleLogout}
      disabled={isLoading}
      className="
        px-3 py-1.5 rounded-lg text-xs font-medium
        text-zinc-400 bg-transparent
        border border-white/6
        hover:text-zinc-200 hover:border-white/12 hover:bg-white/4
        active:scale-[0.97]
        disabled:opacity-40 disabled:cursor-not-allowed disabled:active:scale-100
        transition-all duration-150
        focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500
      "
      aria-busy={isLoading}
    >
      {isLoading ? "Signing out…" : "Sign out"}
    </button>
  );
}
