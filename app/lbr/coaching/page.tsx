import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Personal Coaching",
};

export default function CoachingPage() {
  return (
    <div className="mx-auto max-w-xl px-6 py-20">
      <Link
        href="/"
        className="text-[11px] uppercase tracking-[0.2em] text-lbr-silverMuted transition-colors hover:text-lbr-silver"
      >
        &larr; The Library
      </Link>

      <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-lbr-blush">Personal Coaching</p>

      <h1 className="mt-3 font-serif italic leading-[1.1] text-ryb-white text-[clamp(2rem,6vw,3rem)]">
        Who it&rsquo;s for
      </h1>

      <p className="mt-6 text-[15px] leading-relaxed text-lbr-silver">
        Adults of any gender who want to better understand relationship patterns, reconnect with
        themselves, strengthen personal boundaries, rebuild self-trust, or make meaningful changes
        in their lives.
      </p>

      <p className="mt-5 text-[15px] leading-relaxed text-lbr-silver">
        Sessions are tailored to the individual&rsquo;s experiences, needs and goals.
      </p>

      <div className="mt-10 rounded-[10px] border border-lbr-line bg-white/[0.02] p-6">
        <p className="text-[11px] uppercase tracking-[0.2em] text-lbr-silverMuted">
          Two distinct pathways
        </p>
        <p className="mt-3 text-[15px] leading-relaxed text-lbr-silver">
          We keep <span className="text-ryb-white">survivor recovery</span> and{" "}
          <span className="text-ryb-white">behaviour change / accountability</span> work distinct.
          They are not interchangeable, and they are never combined in the same group setting.
        </p>
      </div>

      <p className="mt-10 text-[15px] leading-relaxed text-lbr-silver">
        To ask about sessions, reach out at{" "}
        <a
          href="mailto:love@thelittleblackrope.ca"
          className="text-lbr-blush underline decoration-lbr-line underline-offset-4 hover:text-ryb-white"
        >
          love@thelittleblackrope.ca
        </a>
        .
      </p>
    </div>
  );
}
