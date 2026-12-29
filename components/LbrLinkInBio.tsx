"use client";

import Link from "next/link";
import { openLbrWaitlist } from "@/lib/lbrWaitlist";

const cardClass =
  "flex w-full items-center justify-between gap-4 rounded-[10px] border border-lbr-blush/40 bg-lbr-blush/10 px-6 py-5 text-left transition-colors hover:border-lbr-blush";

export default function LbrLinkInBio() {
  return (
    <div className="mx-auto mt-10 flex max-w-md flex-col gap-3 text-left">
      <Link href="#library" className={cardClass}>
        <span>
          <span className="block font-serif italic text-lg text-ryb-white">The Library</span>
          <span className="mt-1 block text-xs leading-snug text-lbr-silverMuted">
            Free knot tutorials, plus the locked wearable tutorials
          </span>
        </span>
        <span aria-hidden className="shrink-0 text-xl text-lbr-blush">
          &rarr;
        </span>
      </Link>

      <button type="button" onClick={openLbrWaitlist} className={cardClass}>
        <span>
          <span className="block font-serif italic text-lg text-ryb-white">The Rope</span>
          <span className="mt-1 block text-xs leading-snug text-lbr-silverMuted">
            Hand-braided black cotton Kumihimo rope, copper aglets &mdash; join the waitlist
          </span>
        </span>
        <span aria-hidden className="shrink-0 text-xl text-lbr-blush">
          &rarr;
        </span>
      </button>

      <Link href="/coaching" className={cardClass}>
        <span>
          <span className="block font-serif italic text-lg text-ryb-white">Personal Coaching</span>
          <span className="mt-1 block text-xs leading-snug text-lbr-silverMuted">
            One-on-one support to understand the patterns and break the cycle
          </span>
        </span>
        <span aria-hidden className="shrink-0 text-xl text-lbr-blush">
          &rarr;
        </span>
      </Link>

      <button
        type="button"
        onClick={openLbrWaitlist}
        className="flex w-full items-center justify-between gap-4 rounded-[10px] border border-lbr-line bg-white/[0.02] px-5 py-4 text-left transition-colors hover:border-lbr-silverMuted"
      >
        <span>
          <span className="block text-[15px] text-lbr-silver">Breathwork, Meditation &amp; Yoga</span>
          <span className="mt-1 block text-[10px] uppercase tracking-[0.15em] text-lbr-silverMuted">
            Coming soon &middot; join the waitlist
          </span>
        </span>
        <span aria-hidden className="shrink-0 text-lg text-lbr-silverMuted">
          &rarr;
        </span>
      </button>
    </div>
  );
}
