import { notFound, redirect } from "next/navigation";
import QRCode from "qrcode";
import Image from "next/image";
import { createClient } from "@/lib/supabase/server";
import { AppRecord, DeploymentRecord } from "@/lib/types";

export default async function AppDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: app } = await supabase
    .from("apps")
    .select("*")
    .eq("id", id)
    .eq("user_id", user.id)
    .single();

  if (!app) {
    notFound();
  }

  const { data: deployments } = await supabase
    .from("deployments")
    .select("*")
    .eq("app_id", id)
    .order("created_at", { ascending: false })
    .limit(5);

  const qrDataUrl = app.app_url ? await QRCode.toDataURL(app.app_url) : null;

  return (
    <main className="mx-auto min-h-screen w-full max-w-4xl p-4">
      <h1 className="mb-1 text-2xl font-semibold">{(app as AppRecord).name}</h1>
      <p className="mb-4 text-zinc-400">{(app as AppRecord).description || "No description"}</p>

      <section className="mb-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
        <h2 className="mb-2 text-lg font-medium">Overview</h2>
        <p className="text-sm text-zinc-300">Status: {(app as AppRecord).deployment_status}</p>
        <p className="text-sm text-zinc-300">Privacy: {(app as AppRecord).privacy_status}</p>
        {(app as AppRecord).app_url ? (
          <a href={(app as AppRecord).app_url!} className="mt-3 inline-block rounded-md bg-blue-600 px-3 py-2 text-sm font-medium" target="_blank" rel="noreferrer">
            Open App
          </a>
        ) : null}
      </section>

      <section className="mb-4 rounded-xl border border-zinc-800 bg-zinc-900 p-4">
        <h2 className="mb-2 text-lg font-medium">Add to Home Screen (iPhone)</h2>
        <ol className="list-decimal space-y-1 pl-5 text-sm text-zinc-300">
          <li>Open the app URL in Safari.</li>
          <li>Tap Share.</li>
          <li>Tap Add to Home Screen.</li>
          <li>Confirm name/icon and tap Add.</li>
        </ol>
        {qrDataUrl ? (
          <Image
            src={qrDataUrl}
            alt="QR code"
            width={160}
            height={160}
            unoptimized
            className="mt-4 rounded-md bg-white p-2"
          />
        ) : null}
      </section>

      <section className="rounded-xl border border-zinc-800 bg-zinc-900 p-4">
        <h2 className="mb-2 text-lg font-medium">Latest Deployments</h2>
        <div className="space-y-2 text-sm">
          {(deployments as DeploymentRecord[] | null)?.map((dep) => (
            <div key={dep.id} className="rounded-md border border-zinc-800 p-2">
              <p>Status: {dep.status}</p>
              <p className="text-zinc-400">{new Date(dep.created_at).toLocaleString()}</p>
            </div>
          ))}
          {!deployments?.length ? <p className="text-zinc-400">No deployments yet.</p> : null}
        </div>
      </section>
    </main>
  );
}
