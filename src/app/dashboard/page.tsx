import Link from "next/link";
import { redirect } from "next/navigation";
import { AppCard } from "@/components/app-card";
import { createClient } from "@/lib/supabase/server";
import { addManualApp } from "./actions";
import { signOut } from "@/app/login/actions";
import { AppRecord } from "@/lib/types";
import { hasSupabaseEnv } from "@/lib/env";

export default async function DashboardPage() {
  if (!hasSupabaseEnv()) {
    return (
      <main className="mx-auto min-h-screen w-full max-w-3xl p-4">
        <div className="rounded-xl border border-amber-700/60 bg-amber-950/40 p-5">
          <p className="text-sm uppercase tracking-wide text-amber-200">AppShelf Setup</p>
          <h1 className="mt-1 text-2xl font-semibold text-amber-50">Supabase configuration is missing</h1>
          <p className="mt-2 text-sm text-amber-100/90">
            Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to
            <code> .env.local</code>, then refresh.
          </p>
          <p className="mt-3 text-xs text-amber-200/90">
            Quick start: copy <code>.env.example</code> to <code>.env.local</code> and fill the Supabase values.
          </p>
        </div>
      </main>
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: apps } = await supabase
    .from("apps")
    .select("*")
    .eq("user_id", user.id)
    .order("updated_at", { ascending: false });

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl p-4 pb-20">
      <header className="mb-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-zinc-400">Your AppShelf</p>
          <h1 className="text-2xl font-semibold">Installable private web apps</h1>
        </div>
        <form action={signOut}>
          <button className="rounded-md border border-zinc-700 px-3 py-2 text-sm">Sign out</button>
        </form>
      </header>

      <section className="mb-8 grid gap-3 rounded-xl border border-zinc-800 bg-zinc-900 p-4 md:grid-cols-2">
        <div>
          <h2 className="mb-2 text-lg font-medium">Add Manual URL App</h2>
          <p className="text-sm text-zinc-400">Fast path: paste any existing deployment URL.</p>
        </div>
        <form action={addManualApp} className="grid gap-2">
          <input name="name" placeholder="App name" required className="rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2" />
          <input name="app_url" placeholder="https://your-app.vercel.app" required className="rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2" />
          <input name="description" placeholder="Short description" className="rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2" />
          <div className="grid grid-cols-2 gap-2">
            <input name="category" placeholder="Category" className="rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2" />
            <select name="privacy_status" className="rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2">
              <option value="private">Private</option>
              <option value="unlisted">Unlisted</option>
            </select>
          </div>
          <button type="submit" className="rounded-md bg-blue-600 px-3 py-2 font-medium">Save app</button>
        </form>
      </section>

      <section className="mb-4 flex flex-wrap items-center gap-2">
        <Link href="/apps/new?source=github" className="rounded-md border border-zinc-700 px-3 py-1.5 text-sm">Import from GitHub</Link>
        <Link href="/apps/new?source=ai" className="rounded-md border border-zinc-700 px-3 py-1.5 text-sm">Generate AI spec</Link>
        <span className="rounded-md border border-amber-700/60 bg-amber-950/40 px-3 py-1.5 text-xs text-amber-200">
          Privacy note: unlisted deployment URLs can still be accessed by direct link.
        </span>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {(apps as AppRecord[] | null)?.map((app) => (
          <AppCard key={app.id} app={app} />
        ))}
      </section>
    </main>
  );
}
