import { ArrowRight, Bike, Car, MapPin, Mountain } from "lucide-react";
import { destinations } from "../../data/destinations";

const transportOptions = [
  {
    title: "4x4 off-road jeep rides",
    description:
      "Take the rugged trail to Kodachadri peak with a local jeep and driver.",
    icon: Mountain,
  },
  {
    title: "Sightseeing cabs & tempo travellers",
    description:
      "Arrange a car or group vehicle for Jog Falls, Bheemeshwara and nearby temples.",
    icon: Car,
  },
  {
    title: "Two-wheeler rentals",
    description:
      "Explore at your own pace with a bike or scooter, ideal for solo travellers and couples.",
    icon: Bike,
  },
  {
    title: "Station & bus-stop pickup",
    description:
      "Pickup and drop can be arranged from Shimoga, Kundapura, Byndoor and Kollur.",
    icon: MapPin,
  },
];

const kodachadriImage = destinations.find(
  (destination) => destination.name === "Kodachadri Peak",
)?.image;

export default function Transport() {
  return (
    <section id="transport" className="bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr] lg:gap-16">
          <div>
            <p className="eyebrow">Vehicle &amp; transport facilities</p>
            <h2 className="display mt-3 text-5xl font-semibold leading-none sm:text-6xl">
              Getting here,
              <br />
              <i>made easy.</i>
            </h2>
            <p className="mt-6 max-w-md text-sm leading-6 text-ink/60">
              From the peak trail to your station pickup, we can help make the
              journeys around your stay feel simple.
            </p>

            <div className="relative mt-9 h-72 overflow-hidden rounded-[1.75rem] bg-pine sm:h-96">
              {kodachadriImage && (
                <img
                  src={kodachadriImage}
                  alt="Kodachadri peak and its surrounding mountain trails"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                  Local routes, local drivers
                </p>
                <p className="display mt-2 text-3xl font-semibold sm:text-4xl">
                  Take the scenic way.
                </p>
              </div>
            </div>

            <a href="#enquire" className="btn-dark mt-7">
              Plan your transport
              <ArrowRight size={16} />
            </a>
          </div>

          <div className="divide-y divide-ink/10 border-y border-ink/10">
            {transportOptions.map(({ title, description, icon: Icon }, index) => (
              <article key={title} className="flex gap-4 py-6 sm:gap-6 sm:py-7">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-pine">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-moss">
                    0{index + 1}
                  </p>
                  <h3 className="display mt-1 text-2xl font-semibold sm:text-3xl">
                    {title}
                  </h3>
                  <p className="mt-2 max-w-lg text-sm leading-6 text-ink/60">
                    {description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}