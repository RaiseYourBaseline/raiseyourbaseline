import Link from "next/link";

export default function LbrNav() {
  return (
    <nav className="flex justify-end gap-6 px-6 pt-6 text-[11px] uppercase tracking-[0.2em] text-lbr-silverMuted">
      <Link href="/" className="transition-colors hover:text-lbr-blush">
        Home
      </Link>
      <Link href="/library" className="transition-colors hover:text-lbr-blush">
        Library
      </Link>
      <Link href="/coaching" className="transition-colors hover:text-lbr-blush">
        Coaching
      </Link>
    </nav>
  );
}
