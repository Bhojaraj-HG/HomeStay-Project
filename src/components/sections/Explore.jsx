/* -------------------------------------------------------------------------- */
/* EXPLORE                                                                    */
/* -------------------------------------------------------------------------- */
import React, { useState } from "react";
import {
  ArrowRight,
  Compass,
  RotateCcw,
} from "lucide-react";
import {destinations} from "../../data/destinations";

export default function Explore() {
  const [filter, setFilter] = useState("All");
  const [flippedDestination, setFlippedDestination] = useState(null);

  const filtered =
    filter === "All"
      ? destinations
      : destinations.filter((destination) => destination.type === filter);

  return (
    <section id="explore" className="bg-[#e8e3d8] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Around the homestays</p>

            <h2 className="display mt-3 text-5xl font-semibold leading-none sm:text-6xl">
              Go somewhere.
              <br />
              <i>Or don't.</i>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {["All", "Nature", "Adventure", "Culture"].map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => {
                  setFilter(item);
                  setFlippedDestination(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  filter === item
                    ? "bg-ink text-white"
                    : "bg-white text-ink/60 hover:text-ink"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((destination) => (
              <button
                type="button"
                key={destination.name}
                aria-pressed={flippedDestination === destination.name}
                aria-label={`${flippedDestination === destination.name ? "Hide" : "View"} route details for ${destination.name}`}
                onClick={() =>
                  setFlippedDestination(
                    flippedDestination === destination.name
                      ? null
                      : destination.name,
                  )
                }
                className="group relative h-[470px] w-full rounded-[2rem] text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine [perspective:1200px]"
              >
                <span
                  className={`absolute inset-0 block transition-transform duration-700 ease-in-out [transform-style:preserve-3d] motion-reduce:transition-none ${
                    flippedDestination === destination.name
                      ? "[transform:rotateY(180deg)]"
                      : ""
                  }`}
                >
                  <span className="absolute inset-0 block overflow-hidden rounded-[2rem] bg-white text-ink shadow-soft [backface-visibility:hidden]">
                    <span className="relative block h-56 overflow-hidden">
                      <img
                        src={destination.image}
                        alt={destination.name}
                        className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                      />

                      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest">
                        {destination.type}
                      </span>
                    </span>

                    <span className="flex h-[246px] flex-col p-5">
                      <span className="flex items-start justify-between gap-3">
                        <span className="display line-clamp-2 min-h-16 text-2xl font-semibold leading-[1.05]">
                          {destination.name}
                        </span>
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-cream">
                          <ArrowRight size={16} />
                        </span>
                      </span>

                      <span className="mt-1 line-clamp-3 min-h-15 overflow-hidden text-xs leading-5 text-ink/55">
                        {destination.blurb}
                      </span>

                      <span className="mt-auto flex items-center gap-3 border-t border-ink/10 pt-3 text-xs font-semibold text-ink/50">
                        <span>{destination.distance}</span>
                        <span aria-hidden="true">•</span>
                        <span>{destination.time} drive</span>
                      </span>
                    </span>
                  </span>

                  <span className="absolute inset-0 flex flex-col overflow-hidden rounded-[2rem] bg-pine p-5 text-left text-white shadow-soft [backface-visibility:hidden] [transform:rotateY(180deg)] sm:p-6">
                    <span className="eyebrow !text-sand">Selected route</span>
                    <span className="display mt-2 line-clamp-2 text-[2rem] font-semibold leading-[1.05]">
                      {destination.name}
                    </span>
                    <span className="mt-2 max-h-16 overflow-y-auto pr-1 text-xs leading-5 text-white/70 [scrollbar-width:thin]">
                      {destination.blurb}
                    </span>

                    <span className="mt-4 shrink-0 rounded-2xl bg-white/10 p-3">
                      <span className="flex items-center justify-between text-sm">
                        <span className="text-white/60">Distance</span>
                        <b>{destination.distance}</b>
                      </span>
                      <span className="my-2 block h-px bg-white/10" />
                      <span className="flex items-center justify-between text-sm">
                        <span className="text-white/60">Drive</span>
                        <b>{destination.time}</b>
                      </span>
                      <span className="my-2 block h-px bg-white/10" />
                      <span className="flex items-center justify-between text-sm">
                        <span className="text-white/60">Best for</span>
                        <b>{destination.type}</b>
                      </span>
                    </span>

                    <span className="mt-auto flex items-center gap-2 pt-3 text-xs text-white/60">
                      <Compass size={15} aria-hidden="true" />
                      Local driver available on request
                    </span>
                    <span className="mt-2 flex items-center gap-2 text-xs font-semibold text-white/80">
                      <RotateCcw size={14} aria-hidden="true" />
                      Tap to see destination
                    </span>
                  </span>
                </span>
              </button>
            ))}
        </div>
      </div>
    </section>
  );
}