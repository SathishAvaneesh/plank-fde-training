// The only module that reads process.env. Everything else imports `config`.
//
// VERCEL_ENV and VERCEL_GIT_COMMIT_SHA are system variables that Vercel sets on
// every deployment. Neither exists on your machine, so each has a local fallback.

type DeploymentEnv = "production" | "preview" | "development";

function readDeploymentEnv(value: string | undefined): DeploymentEnv {
  if (value === "production" || value === "preview" || value === "development") {
    return value;
  }
  return "development";
}

export const config = {
  /** Which Vercel environment this deployment is: production, preview, or development. */
  env: readDeploymentEnv(process.env.VERCEL_ENV),
  /** Short (7-character) Git commit SHA of this deployment, or "local" on your machine. */
  commit: process.env.VERCEL_GIT_COMMIT_SHA?.slice(0, 7) ?? "local",
} as const;
