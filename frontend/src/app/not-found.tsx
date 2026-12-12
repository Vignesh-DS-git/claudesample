import Link from "next/link";

export default function NotFound() {
  return (
    <div className="space-y-4 py-16 text-center">
      <h1 className="text-2xl font-bold">Player not found</h1>
      <p className="text-zinc-500">We don&apos;t have stats for that page.</p>
      <Link href="/" className="text-emerald-600 hover:underline">
        Back to all players
      </Link>
    </div>
  );
}
