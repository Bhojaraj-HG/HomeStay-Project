/* -------------------------------------------------------------------------- */
/* STATS                                                                      */
/* -------------------------------------------------------------------------- */
import {
  BedDouble,
  Coffee,
  Mountain,
  Users
} from "lucide-react";

export default function Stats() {
  const items = [
    {
      Icon: BedDouble,
      title: "3 private rooms",
      text: "Thoughtful spaces with valley views",
    },
    {
      Icon: Coffee,
      title: "Farm breakfast",
      text: "Fresh, local and made each morning",
    },
    {
      Icon: Mountain,
      title: "Quiet hills",
      text: "Cooler air and forest on the doorstep",
    },
    {
      Icon: Users,
      title: "2–8 guests",
      text: "Perfect for couples, families and friends",
    },
  ];

  return (
    <section id="stay" className="border-b border-ink/10 bg-cream">
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {items.map(({ Icon, title, text }) => (
          <div key={title} className="flex gap-4">
            <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-pine text-white">
              <Icon size={18} />
            </span>

            <div>
              <h3 className="font-semibold">{title}</h3>

              <p className="mt-1 text-sm leading-6 text-ink/55">
                {text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
