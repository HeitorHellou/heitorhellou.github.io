import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-semibold tracking-tight">space-sheep</h1>
      <p className="text-zinc-600 dark:text-zinc-300">
        Writing on whatever I find interesting, plus notes on things I build.
      </p>
      <nav className="flex flex-col gap-2">
        <Link href="/essays/" className="font-medium hover:underline">
          Essays →
        </Link>
        <Link href="/projects/" className="font-medium hover:underline">
          Projects →
        </Link>
        <Link href="/about/" className="font-medium hover:underline">
          About →
        </Link>
      </nav>
    </div>
  );
}
