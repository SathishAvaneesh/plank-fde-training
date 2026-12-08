import type { Metadata } from "next";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { config } from "@/lib/config";

export const metadata: Metadata = {
  title: "Settings",
};

const envBadgeVariant = {
  production: "default",
  preview: "secondary",
  development: "outline",
} as const;

export default function SettingsPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16">
      <h1 className="mb-8 text-2xl font-semibold tracking-tight">Settings</h1>
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            Deployment
            <Badge variant={envBadgeVariant[config.env]}>{config.env}</Badge>
          </CardTitle>
          <CardDescription>
            The environment this instance runs in and the commit it serves.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-[auto_1fr] items-center gap-x-8 text-sm">
            <dt className="text-muted-foreground">Commit</dt>
            <dd className="font-mono">{config.commit}</dd>
          </dl>
        </CardContent>
      </Card>
    </main>
  );
}
