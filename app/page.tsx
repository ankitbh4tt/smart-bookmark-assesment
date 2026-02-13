import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import LoginButton from "@/components/LoginButton";
import Dashboard from "@/components/Dashboard";

export const metadata = {
  title: "Smart Bookmarks",
  description: "Organize your bookmarks with ease",
};

export default async function Home() {
  const cookieStore = await cookies();

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
      },
    },
  );
  const {
    data: { user },
  } = await supabase.auth.getUser();

  /* ── Unauthenticated ── */
  if (!user) {
    return (
      <main className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6">
        <div className="w-full max-w-md text-center space-y-10">
          {/* Branding */}
          <div className="space-y-3">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white/4 border border-white/6 mb-2">
              <span className="text-sm font-semibold tracking-tight text-white">
                SB
              </span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white">
              Smart Bookmarks
            </h1>
            <p className="text-zinc-400 text-base leading-relaxed max-w-xs mx-auto">
              Save, organise and sync your bookmarks across every device in
              real&#8209;time.
            </p>
          </div>

          <LoginButton />
        </div>
      </main>
    );
  }

  /* ── Authenticated ── */
  return (
    <main className="relative z-10 min-h-screen">
      <Dashboard user={user} />
    </main>
  );
}
