/* -------------------------------------------------------------------------- */
/* STATS                                                                      */
/* -------------------------------------------------------------------------- */
import {
  Coffee,
  Compass,
  Map,
  TentTree,
  CarFront,
} from "lucide-react";

export default function Stats() {
  const items = [
    {
      Icon: Coffee,
      title: "Complimentary breakfast",
      text: "Fresh local breakfast with every stay",
    },
    {
      Icon: CarFront,
      title: "Transportation",
      text: "Jeeps, cabs and station pickups arranged",
    },
    {
      Icon: TentTree,
      title: "Camping spots",
      text: "Scenic outdoor stays for nature lovers",
    },
    {
      Icon: Map,
      title: "Trek booking",
      text: "Kodachadri trails and local routes planned",
    },
    {
      Icon: Compass,
      title: "Guided experiences",
      text: "Experienced local guides for safe exploration",
    },
  ];

  return (
    <section id="stay" className="border-b border-ink/10 bg-cream">
      <div className="mx-auto grid max-w-7xl overflow-hidden border-x border-ink/10 px-0 sm:grid-cols-2 lg:grid-cols-5 lg:px-8">
        {items.map(({ Icon, title, text }) => (
          <div
            key={title}
            className="group flex min-h-[5rem] items-start gap-3 border-b border-ink/10 bg-cream px-4 py-4 last:border-b-0 sm:border-r sm:px-5 lg:border-b-0"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-pine text-white transition group-hover:-translate-y-0.5 group-hover:bg-clay">
              <Icon size={19} aria-hidden="true" />
            </span>

            <div>
              <h3 className="text-sm font-semibold leading-5">{title}</h3>
              <p className="mt-2 text-xs leading-5 text-ink/55">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
