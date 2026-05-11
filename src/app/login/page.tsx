import { requestPasswordReset, signIn, signUp } from "./actions";
import { hasSupabaseEnv } from "@/lib/env";

export default function LoginPage() {
  const configured = hasSupabaseEnv();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center gap-6 px-4">
      <div>
        <p className="text-sm uppercase tracking-wide text-zinc-400">AppShelf</p>
        <h1 className="text-3xl font-semibold">Deploy and manage your app shelf</h1>
      </div>

      {!configured ? (
        <div className="rounded-xl border border-amber-700/60 bg-amber-950/40 p-4 text-sm text-amber-100">
          Supabase env vars are missing. Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and
          <code> NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in <code>.env.local</code> first.
        </div>
      ) : null}

      <form action={signIn} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 space-y-3">
        <h2 className="text-lg font-medium">Sign in</h2>
        <input name="email" type="email" placeholder="Email" required className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2" disabled={!configured} />
        <input name="password" type="password" placeholder="Password" required className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2" disabled={!configured} />
        <button type="submit" className="w-full rounded-md bg-blue-600 px-4 py-2 font-medium disabled:opacity-50" disabled={!configured}>Sign in</button>
      </form>

      <form action={signUp} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 space-y-3">
        <h2 className="text-lg font-medium">Create account</h2>
        <input name="email" type="email" placeholder="Email" required className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2" disabled={!configured} />
        <input name="password" type="password" placeholder="Password" required className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2" disabled={!configured} />
        <button type="submit" className="w-full rounded-md bg-zinc-100 px-4 py-2 font-medium text-zinc-900 disabled:opacity-50" disabled={!configured}>Sign up</button>
      </form>

      <form action={requestPasswordReset} className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 space-y-3">
        <h2 className="text-lg font-medium">Reset password</h2>
        <input name="email" type="email" placeholder="Email" required className="w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2" disabled={!configured} />
        <button type="submit" className="w-full rounded-md border border-zinc-600 px-4 py-2 disabled:opacity-50" disabled={!configured}>Send reset link</button>
      </form>
    </main>
  );
}
