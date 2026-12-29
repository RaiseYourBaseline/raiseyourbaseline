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
        Understand the programming. Upgrade it. Break the cycle.
      </h1>

      <p className="mt-6 text-[15px] leading-relaxed text-lbr-silver">
        You know something has to change. You just don&rsquo;t know where to start. That&rsquo;s
        where we begin.
      </p>

      <p className="mt-5 text-[15px] leading-relaxed text-lbr-silver">
        Personal Coaching with The Little Black Rope is one-on-one support for adults of any
        gender who want to understand what they&rsquo;ve lived through, see the patterns that keep
        repeating, make sense of them, and come back to themselves.
      </p>

      <p className="mt-5 text-[15px] leading-relaxed text-lbr-silver">
        No two stories are the same, so no two sessions are either. Every session is shaped around
        you: your experiences, your goals, your pace. The focus is on awareness, ownership, and
        real change.
      </p>

      <h2 className="mt-14 font-serif italic text-ryb-white text-[clamp(1.4rem,4vw,1.9rem)]">
        What we can work on
      </h2>
      <ul className="mt-5 space-y-3">
        {[
          "Understanding relationship patterns and the conditioning behind them",
          "Recognising unhealthy dynamics and the cycle of intimate partner violence",
          "Building boundaries and learning to trust yourself again",
          "Reconnecting with your body, your identity, and your sense of self",
          "Emotional awareness and self-regulation",
          "Healthier ways of communicating and relating",
          "Taking accountability and changing behaviour",
        ].map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-lbr-silver">
            <span className="shrink-0 text-lbr-blush">&middot;</span>
            {item}
          </li>
        ))}
      </ul>

      <h2 className="mt-14 font-serif italic text-ryb-white text-[clamp(1.4rem,4vw,1.9rem)]">
        Two separate paths
      </h2>
      <div className="mt-5 rounded-[10px] border border-lbr-line bg-white/[0.02] p-6">
        <p className="text-[15px] leading-relaxed text-lbr-silver">
          This work follows two distinct paths:{" "}
          <span className="text-ryb-white">recovery and reconnection</span> for people who have
          experienced harm, and{" "}
          <span className="text-ryb-white">awareness and accountability</span> for people who
          recognise harmful behaviour in themselves. The two paths never mix.
        </p>
      </div>

      <h2 className="mt-14 font-serif italic text-ryb-white text-[clamp(1.4rem,4vw,1.9rem)]">
        How it works
      </h2>
      <ol className="mt-5 space-y-4">
        {[
          {
            title: "A short phone call (5\u201310 minutes).",
            body: "We talk about what you're looking for and whether this is the right fit.",
          },
          {
            title:
              "A free 20-minute introduction, in person at Parkside Village in Mississauga, or by video call.",
            body: "You ask questions, I explain the approach, and you decide if it feels right. No pressure.",
          },
          {
            title: "One-on-one sessions.",
            body: "By appointment, built around the areas we agree on together.",
          },
        ].map((step, i) => (
          <li key={step.title} className="flex gap-4 text-[15px] leading-relaxed text-lbr-silver">
            <span className="shrink-0 text-lbr-blush">{i + 1}.</span>
            <span>
              <span className="text-ryb-white">{step.title}</span> {step.body}
            </span>
          </li>
        ))}
      </ol>

      <h2 className="mt-14 font-serif italic text-ryb-white text-[clamp(1.4rem,4vw,1.9rem)]">
        The approach
      </h2>
      <p className="mt-5 text-[15px] leading-relaxed text-lbr-silver">
        Change starts with understanding.
      </p>
      <p className="mt-5 text-[15px] leading-relaxed text-lbr-silver">
        My background is in criminology, psychology and child and youth work, including
        developing and leading anger-management and pre-release reintegration sessions. I bring
        that together with something no degree teaches: I was primed from birth to accept it, I
        fought it, and I lived it for twenty years before finding my way out.
      </p>
      <p className="mt-5 text-[15px] leading-relaxed text-lbr-silver">
        I&rsquo;m not here to tell you who to be. I&rsquo;m here to help you see what shaped you,
        where change is possible, and how to become the person you know you are, and want to be.
      </p>

      <h2 className="mt-14 font-serif italic text-ryb-white text-[clamp(1.4rem,4vw,1.9rem)]">
        Start a conversation
      </h2>
      <p className="mt-5 text-[15px] leading-relaxed text-lbr-silver">
        You don&rsquo;t need to have it all figured out. Nobody does.
      </p>
      <p className="mt-5 text-[15px] leading-relaxed">
        <a
          href="mailto:love@thelittleblackrope.ca"
          className="text-lbr-blush underline decoration-lbr-line underline-offset-4 hover:text-ryb-white"
        >
          love@thelittleblackrope.ca
        </a>
      </p>

      <p className="mt-14 text-xs italic leading-relaxed text-lbr-silverMuted">
        All meetings are by appointment. The Little Black Rope offers education and personal
        development. It is not a crisis or emergency service, is not currently an approved Partner
        Assault Response (PAR) program, and does not replace any court-ordered program.
      </p>
    </div>
  );
}
