import Link from "next/link";
import { AppRecord } from "@/lib/types";

export function AppCard({ app }: { app: AppRecord }) {
  return (
    <article className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
      <div className="mb-3 flex items-center justify-between">
        <h3 className="font-semibold">{app.name}</h3>
        <span className="rounded-full border border-zinc-700 px-2 py-0.5 text-xs uppercase">{app.deployment_status}</span>
      </div>
      <p className="mb-2 line-clamp-2 text-sm text-zinc-400">{app.description || "No description yet."}</p>
      <div className="mb-3 flex items-center gap-2 text-xs text-zinc-400">
        <span className="rounded-full border border-zinc-700 px-2 py-0.5">{app.privacy_status}</span>
        <span>{new Date(app.updated_at).toLocaleDateString()}</span>
      </div>
      <div className="flex gap-2 text-sm">
        {app.app_url ? (
          <a href={app.app_url} target="_blank" rel="noreferrer" className="rounded-md bg-blue-600 px-3 py-1.5 font-medium">
            Open App
          </a>
        ) : null}
        <Link href={`/apps/${app.id}`} className="rounded-md border border-zinc-700 px-3 py-1.5">Manage</Link>
      </div>
    </article>
  );
}
