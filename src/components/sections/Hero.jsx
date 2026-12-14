import {
  ArrowDownRight,
  ArrowRight,
  MapPin,
  Sparkles,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/* HERO                                                                       */
/* -------------------------------------------------------------------------- */

export default function Hero() {
  return (
    <section className="relative min-h-[760px] overflow-hidden bg-ink text-white">
      <img
        className="absolute inset-0 h-full w-full object-cover opacity-70"
        src="https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=2200&q=90"
        alt="Misty green mountain landscape"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/15 to-ink" />

      <div className="relative mx-auto flex min-h-[760px] max-w-7xl items-end px-6 pb-20 pt-36 lg:px-8">
        <div className="max-w-4xl">
          <div className="mb-6 flex flex-wrap gap-2">
            <span className="pill">
              <Sparkles size={13} />
              Private mountain homestays
            </span>

            <span className="pill">
              <MapPin size={13} />
              Western Ghats, Karnataka
            </span>
          </div>

          <h1 className="display max-w-4xl text-6xl font-semibold leading-[.88] tracking-[-.035em] sm:text-7xl lg:text-[112px]">
            Come for the view.
            <br />
            <span className="text-white/65">Stay for the quiet.</span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-7 text-white/75 sm:text-lg">
            A collection of warm, design-led hillside stays surrounded by coffee, forest, and morning mist. Slow days, local food, and room to breathe.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#enquire" className="btn-light">
              Plan your stay
              <ArrowRight size={16} />
            </a>

            <a
              href="#explore"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Explore nearby
              <ArrowDownRight size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-7 right-6 hidden max-w-xs text-right text-xs leading-5 text-white/55 lg:block">
        “The kind of place where you stop checking the time.”
        <br />
        <span className="text-white/80">— recent guest</span>
      </div>
    </section>
  );
}