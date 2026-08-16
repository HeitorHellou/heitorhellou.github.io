import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-2xl items-baseline justify-between px-6 py-8">
      <Link href="/" className="font-semibold tracking-tight">
        space-sheep
      </Link>
      <nav className="flex gap-6 text-sm">
        <Link href="/essays/" className="hover:underline">
          Essays
        </Link>
        <Link href="/projects/" className="hover:underline">
          Projects
        </Link>
        <Link href="/about/" className="hover:underline">
          About
        </Link>
      </nav>
    </header>
  );
}
