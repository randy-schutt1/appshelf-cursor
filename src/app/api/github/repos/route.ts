import { NextResponse } from "next/server";

export async function GET() {
  const accessToken = process.env.GITHUB_ACCESS_TOKEN;
  if (!accessToken) {
    return NextResponse.json(
      { error: "Missing GITHUB_ACCESS_TOKEN. Add OAuth wiring for per-user tokens next." },
      { status: 400 },
    );
  }

  const response = await fetch("https://api.github.com/user/repos?per_page=100&sort=updated", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
      Accept: "application/vnd.github+json",
    },
    cache: "no-store",
  });

  if (!response.ok) {
    return NextResponse.json({ error: "Failed to fetch repos" }, { status: response.status });
  }

  const repos = await response.json();
  return NextResponse.json(
    repos.map((repo: { id: number; full_name: string; default_branch: string; private: boolean }) => ({
      id: repo.id,
      full_name: repo.full_name,
      default_branch: repo.default_branch,
      private: repo.private,
    })),
  );
}
