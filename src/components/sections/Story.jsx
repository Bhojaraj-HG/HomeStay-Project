/* -------------------------------------------------------------------------- */
/* STORY                                                                      */
/* -------------------------------------------------------------------------- */
import {
  MoveRight,
} from "lucide-react";

import { gallery } from "../../data/gallery";

export default function Story() {
  return (
    <section
      id="story"
      className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[.85fr_1.15fr] lg:px-8 lg:py-32"
    >
      <div>
        <p className="eyebrow">A different kind of stay</p>

        <h2 className="display mt-4 text-5xl font-semibold leading-[.95] sm:text-6xl">
          Less itinerary.
          <br />
          More <i>feeling.</i>
        </h2>

        <p className="mt-7 max-w-md text-base leading-7 text-ink/65">
          Whispering Pines is built around the simple pleasure of staying
          somewhere beautiful without needing to fill every hour. Read on the
          veranda. Walk into the trees. Eat well. Sleep deeply.
        </p>

        <a href="#enquire" className="btn-dark mt-8">
          Ask about dates
          <MoveRight size={16} />
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <img
          className="mt-12 h-72 w-full rounded-[2rem] object-cover sm:h-96"
          src={gallery[1]}
          alt="Homestay bedroom"
        />

        <img
          className="h-72 w-full rounded-[2rem] object-cover sm:h-96"
          src={gallery[0]}
          alt="Mountain valley"
        />
      </div>
    </section>
  );
}
