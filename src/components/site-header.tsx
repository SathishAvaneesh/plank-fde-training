import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between px-6">
        <Link href="/" className="font-semibold tracking-tight">
          WorkBot
        </Link>
        <nav>
          <Link href="/settings" className="text-sm hover:underline underline-offset-4">
            Settings
          </Link>
        </nav>
      </div>
    </header>
  );
}
