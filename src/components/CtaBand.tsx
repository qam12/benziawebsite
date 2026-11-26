export function CtaBand() {
  return (
    <section className="bg-coral px-5 py-20 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8">
        <h2 className="display-tight max-w-3xl text-[clamp(2.4rem,6vw,4.5rem)] text-ink">
          Your chat is waiting for its new favourite emote.
        </h2>
        <a
          href="#commission"
          className="rounded-full bg-ink px-8 py-5 text-lg font-bold text-cream transition-transform hover:-translate-y-0.5"
        >
          Start a commission
        </a>
      </div>
    </section>
  );
}
