"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function addManualApp(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { error: "You must be logged in." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const app_url = String(formData.get("app_url") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const privacy_status = String(formData.get("privacy_status") ?? "private");

  if (!name || !app_url) {
    return { error: "Name and URL are required." };
  }

  const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)+/g, "")}-${randomUUID().slice(0, 6)}`;

  const { error } = await supabase.from("apps").insert({
    user_id: user.id,
    name,
    slug,
    description,
    app_url,
    category,
    privacy_status,
    source_type: "manual_url",
    deployment_status: "live",
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  return { success: true };
}
