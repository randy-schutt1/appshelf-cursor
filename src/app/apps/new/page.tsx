import Link from "next/link";

export default async function NewAppPage({
  searchParams,
}: {
  searchParams: Promise<{ source?: string }>;
}) {
  const { source } = await searchParams;

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl p-4">
      <Link href="/dashboard" className="text-sm text-zinc-400">← Back to dashboard</Link>
      <h1 className="mt-2 text-2xl font-semibold">Add App Wizard</h1>
      <p className="mb-4 text-zinc-400">Current source: {source ?? "choose"}</p>

      <section className="mb-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
        <h2 className="mb-2 text-lg font-medium">GitHub Import (MVP scaffolding)</h2>
        <p className="text-sm text-zinc-300">Use <code>/api/github/repos</code> for repo list and <code>/api/deployments</code> to trigger deploy jobs.</p>
      </section>

      <section className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
        <h2 className="mb-2 text-lg font-medium">AI App Spec</h2>
        <form action="/api/ai/spec" method="post" className="space-y-2">
          <textarea name="prompt" placeholder="Describe the app you want to build" className="min-h-24 w-full rounded-md border border-zinc-700 bg-zinc-950 px-3 py-2" />
          <p className="text-xs text-zinc-400">Use API client/JS fetch for JSON response in production UI.</p>
        </form>
      </section>
    </main>
  );
}
