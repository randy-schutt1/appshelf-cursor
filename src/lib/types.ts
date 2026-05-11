export type AppStatus = "draft" | "deploying" | "live" | "failed" | "archived";
export type PrivacyStatus = "private" | "unlisted";

export interface AppRecord {
  id: string;
  user_id: string;
  name: string;
  slug: string;
  description: string | null;
  icon_url: string | null;
  app_url: string | null;
  github_repo_url: string | null;
  github_branch: string | null;
  deployment_status: AppStatus;
  privacy_status: PrivacyStatus;
  category: string | null;
  created_at: string;
  updated_at: string;
}

export interface DeploymentRecord {
  id: string;
  app_id: string;
  status: string;
  deployment_url: string | null;
  logs: string | null;
  created_at: string;
}
