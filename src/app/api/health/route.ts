import { connection } from "next/server";

import { config } from "@/lib/config";

export async function GET() {
  // Run on every request instead of being prerendered at build time. A health
  // check served as a static file would answer "ok" even if the server were down.
  await connection();
  return Response.json({ status: "ok", commit: config.commit });
}
