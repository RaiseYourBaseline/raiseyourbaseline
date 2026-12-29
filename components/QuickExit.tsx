"use client";

const EXIT_URL = "https://www.google.com";

export default function QuickExit() {
  function exit() {
    try {
      window.history.replaceState(null, "", EXIT_URL);
    } catch {}
    window.location.replace(EXIT_URL);
  }

  return (
    <button
      type="button"
      onClick={exit}
      aria-label="Quick exit this site"
      className="fixed left-3 top-3 z-50 rounded-full bg-black/60 px-3 py-1.5 text-[11px] font-medium text-white/90 backdrop-blur-sm transition-colors hover:bg-black/80"
    >
      Quick Exit
    </button>
  );
}
