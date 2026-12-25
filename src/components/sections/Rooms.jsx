/* -------------------------------------------------------------------------- */
/* ROOMS                                                                      */
/* -------------------------------------------------------------------------- */
import {
  ArrowRight,
} from "lucide-react";
import {rooms} from "../../data/rooms"
export default function Rooms() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
      <div>
        <div className="max-w-2xl">
          <p className="eyebrow">COMFORT & CALM</p>

          <h2 className="display mt-3 text-5xl font-semibold leading-none sm:text-6xl">
            Find your place
            <br />
            <i>to stay.</i>
          </h2>

          <p className="mt-5 max-w-lg text-sm leading-6 text-ink/60">
            Explore a handpicked collection of stays around Kodachadri, each
            with its own character and a warm local welcome.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {rooms.map((room) => (
            <a
              key={room.name}
              href="#enquire"
              aria-label={`Enquire about ${room.name}`}
              className="group overflow-hidden rounded-[1.75rem] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-pine"
            >
              <div className="h-64 overflow-hidden bg-cream sm:h-72">
                <img
                  src={room.image}
                  alt={room.name}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />
              </div>

              <div className="p-5 sm:p-6">
                <h3 className="display min-h-16 text-3xl font-semibold leading-tight">
                  {room.name}
                </h3>

                <p className="mt-2 text-sm leading-6 text-ink/55">
                  {room.meta}
                </p>

                <span className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4 text-xs font-semibold text-ink/60">
                  Enquire about this stay
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-cream text-ink transition group-hover:bg-pine group-hover:text-white">
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}