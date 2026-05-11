import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { appId } = (await request.json()) as { appId?: string };

  if (!appId) {
    return NextResponse.json({ error: "appId is required" }, { status: 400 });
  }

  const { data: app } = await supabase
    .from("apps")
    .select("*")
    .eq("id", appId)
    .eq("user_id", user.id)
    .single();

  if (!app) {
    return NextResponse.json({ error: "App not found" }, { status: 404 });
  }

  if (!process.env.VERCEL_ACCESS_TOKEN) {
    return NextResponse.json(
      { error: "Missing VERCEL_ACCESS_TOKEN. Connect Vercel API credentials to enable deployment." },
      { status: 400 },
    );
  }

  await supabase.from("deployments").insert({
    app_id: appId,
    status: "deploying",
    logs: "Deployment initiated. Wire Vercel project creation and webhook updates in next iteration.",
  });

  await supabase.from("apps").update({ deployment_status: "deploying" }).eq("id", appId);

  return NextResponse.json({ status: "deploying" });
}
