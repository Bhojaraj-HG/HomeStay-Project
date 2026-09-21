import React, { useState } from "react";
import {
  Check,
  Instagram,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

function Field({ label, placeholder, type = "text" }) {
  return (
    <div>
      <label className="text-xs font-semibold">{label}</label>

      <input
        required
        type={type}
        placeholder={placeholder}
        className="mt-2 w-full rounded-2xl border border-ink/10 bg-cream px-4 py-3.5 text-sm outline-none focus:border-pine"
      />
    </div>
  );
}

export default function Enquiry() {
  const [sent, setSent] = useState(false);

  function submit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <section id="enquire" className="bg-[#e8e3d8] py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
        <div>
          <p className="eyebrow">Plan a slower weekend</p>

          <h2 className="display mt-3 text-5xl font-semibold leading-none sm:text-6xl">
            Tell us when
            <br />
            <i>you'd like to arrive.</i>
          </h2>

          <p className="mt-6 max-w-md text-sm leading-6 text-ink/60">
            Send a simple enquiry. We'll reply with availability, room options
            and everything you need to plan the trip.
          </p>

          <div className="mt-10 space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <Phone size={16} />
              <span>+91 90000 12345</span>
            </div>

            <div className="flex items-center gap-3">
              <Instagram size={16} />
              <span>@whisperingpines.stay</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={16} />
              <span>Chikmagalur, Karnataka</span>
            </div>
          </div>
        </div>

        <form
          onSubmit={submit}
          className="rounded-[2rem] bg-white p-6 shadow-soft sm:p-8"
        >
          {sent ? (
            <div className="grid min-h-[420px] place-items-center text-center">
              <div>
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-pine text-white">
                  <Check />
                </span>

                <h3 className="display mt-5 text-4xl font-semibold">
                  Enquiry received.
                </h3>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-ink/55">
                  Thanks — this demo form is ready to connect to your email or
                  backend when you're ready.
                </p>

                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="btn-dark mt-7"
                >
                  Send another
                </button>
              </div>
            </div>
          ) : (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Your name" placeholder="Name" />

                <Field
                  label="Email"
                  placeholder="you@example.com"
                  type="email"
                />
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Check in" type="date" />
                <Field label="Check out" type="date" />
              </div>

              <div className="mt-5">
                <label className="text-xs font-semibold">Guests</label>

                <select className="mt-2 w-full rounded-2xl border border-ink/10 bg-cream px-4 py-3.5 text-sm outline-none focus:border-pine">
                  <option>2 guests</option>
                  <option>3–4 guests</option>
                  <option>5–6 guests</option>
                  <option>7–8 guests</option>
                </select>
              </div>

              <div className="mt-5">
                <label className="text-xs font-semibold">Message</label>

                <textarea
                  required
                  rows="4"
                  placeholder="Tell us what kind of stay you're dreaming about..."
                  className="mt-2 w-full resize-none rounded-2xl border border-ink/10 bg-cream px-4 py-3.5 text-sm outline-none focus:border-pine"
                />
              </div>

              <button type="submit" className="btn-dark mt-6 w-full">
                Send enquiry
                <Send size={16} />
              </button>

              <p className="mt-4 text-center text-[11px] text-ink/40">
                No payment required · We reply personally
              </p>
            </>
          )}
        </form>
      </div>
    </section>
  );
}