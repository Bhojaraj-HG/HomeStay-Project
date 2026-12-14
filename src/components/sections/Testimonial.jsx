/* -------------------------------------------------------------------------- */
/* TESTIMONIAL                                                                */
/* -------------------------------------------------------------------------- */
import {
  Star,
} from "lucide-react";
export default function Testimonial() {
  return (
    <section className="relative overflow-hidden bg-ink py-16 text-white lg:py-24">
      <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full border border-white/10" />
      <div className="absolute -bottom-44 -left-20 h-96 w-96 rounded-full border border-white/10" />

      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <Star
          className="mx-auto text-sand"
          size={20}
          fill="currentColor"
        />

        <blockquote className="display mt-7 text-5xl font-semibold leading-[.98] sm:text-6xl lg:text-7xl">
          “We came for two nights and immediately wished we'd booked five.”
        </blockquote>

        <p className="mt-7 text-sm text-white/50">
          — Ananya & Rahul · Bengaluru
        </p>
      </div>
    </section>
  );
}