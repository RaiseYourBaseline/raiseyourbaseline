import type { Metadata } from "next";
import LbrLinkInBio from "@/components/LbrLinkInBio";

export const metadata: Metadata = {
  title: "The Little Black Rope",
  description: "Free knot tutorials, a handmade rope, and one-on-one coaching. Tie into yourself.",
};

export default function LbrHome() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-20 text-center">
      <p className="text-[11px] uppercase tracking-[0.3em] text-lbr-silverMuted">Tie into yourself.</p>

      <h1 className="mt-4 font-serif italic leading-[1.1] tracking-[0.01em] text-ryb-white text-[clamp(2.25rem,7vw,3.5rem)]">
        The Little Black Rope
      </h1>

      <div className="mx-auto mt-7 h-px w-10 bg-lbr-line" />

      <p className="mx-auto mt-7 max-w-md text-[15px] leading-relaxed text-lbr-silver">
        Free knot tutorials, a handmade rope, and one-on-one coaching &mdash; start here.
      </p>

      <LbrLinkInBio />

      <p className="mx-auto mt-10 max-w-sm text-xs leading-relaxed text-lbr-silverMuted">
        Part of every rope supports women&rsquo;s shelters. Details at launch.
      </p>
    </div>
  );
}
