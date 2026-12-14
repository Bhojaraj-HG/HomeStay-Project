import React, { useState } from "react";
import {
  ArrowRight,
  X,
} from "lucide-react";
import { gallery } from "../../data/gallery";

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section
      id="gallery"
      className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24"
    >
      <div className="flex items-end justify-between gap-6">
        <div>
          <p className="eyebrow">A glimpse</p>

          <h2 className="display mt-3 text-5xl font-semibold">
            The quiet, <i>pictured.</i>
          </h2>
        </div>

        <a
          href="#enquire"
          className="hidden items-center gap-2 text-sm font-semibold sm:flex"
        >
          Come see it
          <ArrowRight size={16} />
        </a>
      </div>

      <div className="mt-10 grid auto-rows-[180px] grid-cols-2 gap-3 sm:auto-rows-[220px] sm:grid-cols-4">
        {gallery.map((image, index) => (
          <button
            type="button"
            key={image}
            onClick={() => setLightbox(index)}
            className={`group relative overflow-hidden rounded-[1.5rem] ${
              index === 0
                ? "col-span-2 row-span-2"
                : index === 3
                  ? "row-span-2"
                  : ""
            }`}
          >
            <img
              src={image}
              alt="Whispering Pines gallery"
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />

            <span className="absolute inset-0 bg-ink/0 transition group-hover:bg-ink/15" />
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[60] grid place-items-center bg-ink/95 p-5"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white"
            aria-label="Close gallery"
          >
            <X />
          </button>

          <img
            src={gallery[lightbox]}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[85vh] max-w-[92vw] rounded-2xl object-contain"
            alt="Gallery enlarged"
          />
        </div>
      )}
    </section>
  );
}