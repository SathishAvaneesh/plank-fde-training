import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const teams = [
  {
    name: "Operations",
    description: "Answers policy questions and files requests from any channel.",
  },
  {
    name: "Finance",
    description: "Explains invoices and expense rules, and tracks what needs approval.",
  },
  {
    name: "Support",
    description: "Drafts replies from the knowledge base, with sources, for a person to send.",
  },
];

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-24">
      <h1 className="max-w-2xl text-5xl font-semibold tracking-tight">
        An assistant for the teams that keep a company running
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
        WorkBot answers questions, files requests and runs workflows for operations, finance and
        support teams, and for the customers they serve.
      </p>
      {/* buttonVariants() only joins class strings; cn() resolves the conflicts between them
          (e.g. border-transparent vs border-border), the same way the <Button> component does. */}
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/settings" className={cn(buttonVariants({ size: "lg" }))}>
          Open settings
          <ArrowRight data-icon="inline-end" />
        </Link>
        {/* A plain <a>, not <Link>: /api/health is a JSON endpoint, not a page to navigate to. */}
        <a href="/api/health" className={cn(buttonVariants({ variant: "outline", size: "lg" }))}>
          Health check
        </a>
      </div>
      <div className="mt-20 grid gap-4 sm:grid-cols-3">
        {teams.map((team) => (
          <Card key={team.name}>
            <CardHeader>
              <CardTitle>{team.name}</CardTitle>
              <CardDescription>{team.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </main>
  );
}
