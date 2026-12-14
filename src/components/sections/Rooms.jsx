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
      <div className="grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
        <div>
          <p className="eyebrow">Sleep well</p>

          <h2 className="display mt-3 text-5xl font-semibold leading-none sm:text-6xl">
            Three rooms.
            <br />
            <i>One mood.</i>
          </h2>

          <p className="mt-6 max-w-sm text-sm leading-6 text-ink/60">
            Natural textures, soft linen and big windows. Designed to feel like
            part of the landscape, not separate from it.
          </p>
        </div>

        <div className="space-y-4">
          {rooms.map((room) => (
            <div
              key={room.name}
              className="group flex items-center gap-5 rounded-[1.75rem] border border-ink/10 bg-white p-3 transition hover:shadow-soft"
            >
              <img
                src={room.image}
                alt={room.name}
                className="h-28 w-32 rounded-2xl object-cover sm:h-32 sm:w-44"
              />

              <div className="flex-1">
                <p className="eyebrow">Room</p>

                <h3 className="display mt-1 text-3xl font-semibold">
                  {room.name}
                </h3>

                <p className="mt-1 text-sm text-ink/50">{room.meta}</p>
              </div>

              <ArrowRight className="mr-3 hidden text-ink/30 transition group-hover:translate-x-1 group-hover:text-ink sm:block" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}