/* -------------------------------------------------------------------------- */
/* EXPLORE                                                                    */
/* -------------------------------------------------------------------------- */
import React, { useState } from "react";
import {
  ArrowRight,
  Compass,
} from "lucide-react";
import {destinations} from "../../data/destinations";

export default function Explore() {
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(destinations[0]);

  const filtered =
    filter === "All"
      ? destinations
      : destinations.filter((destination) => destination.type === filter);

  return (
    <section id="explore" className="bg-[#e8e3d8] py-24 lg:py-32">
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
                onClick={() => setFilter(item)}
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

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.3fr_.7fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {filtered.map((destination) => (
              <button
                type="button"
                key={destination.name}
                onClick={() => setSelected(destination)}
                className={`group overflow-hidden rounded-[2rem] bg-white text-left ${
                  selected.name === destination.name
                    ? "ring-2 ring-pine"
                    : ""
                }`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={destination.image}
                    alt={destination.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  />

                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest">
                    {destination.type}
                  </span>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="display text-3xl font-semibold">
                      {destination.name}
                    </h3>

                    {/* FIXED: directly using ArrowRight instead of ArrowUpRight */}
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-cream">
                      <ArrowRight size={16} />
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-ink/55">
                    {destination.blurb}
                  </p>

                  <div className="mt-5 flex gap-4 text-xs font-semibold text-ink/50">
                    <span>{destination.distance}</span>
                    <span>•</span>
                    <span>{destination.time} drive</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="sticky top-28 h-fit overflow-hidden rounded-[2rem] bg-pine p-7 text-white shadow-soft lg:min-h-[520px]">
            <p className="eyebrow !text-sand">Selected route</p>

            <h3 className="display mt-3 text-5xl font-semibold">
              {selected.name}
            </h3>

            <p className="mt-4 text-sm leading-6 text-white/65">
              {selected.blurb}
            </p>

            <div className="mt-8 rounded-3xl bg-white/10 p-5">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/60">Distance</span>
                <b>{selected.distance}</b>
              </div>

              <div className="my-4 h-px bg-white/10" />

              <div className="flex items-center justify-between text-sm">
                <span className="text-white/60">Drive</span>
                <b>{selected.time}</b>
              </div>

              <div className="my-4 h-px bg-white/10" />

              <div className="flex items-center justify-between text-sm">
                <span className="text-white/60">Best for</span>
                <b>{selected.type}</b>
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 text-xs text-white/60">
              <Compass size={16} />
              We can arrange a local driver on request.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}