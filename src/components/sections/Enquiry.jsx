import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import {
  Check,
  MapPin,
  Minus,
  Phone,
  Plus,
  Send,
  Mail,
} from "lucide-react";

const enquiryEmail = "kantharajnellibeedu@gmail.com";
const minimumGuests = 1;

function formatDateForInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function addCalendarDays(value, days) {
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  date.setDate(date.getDate() + days);
  return formatDateForInput(date);
}

function Field({ label, name, placeholder, type = "text", autoComplete, inputMode }) {
  return (
    <div>
      <label htmlFor={name} className="text-xs font-semibold">
        {label}
      </label>

      <input
        required
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        className="mt-2 w-full rounded-2xl border border-ink/10 bg-cream px-4 py-3.5 text-sm outline-none focus:border-pine"
      />
    </div>
  );
}

export default function Enquiry() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [dateError, setDateError] = useState("");
  const [guestCount, setGuestCount] = useState(minimumGuests);
  const today = formatDateForInput(new Date());

  async function submit(event) {
    event.preventDefault();

    if (!checkIn || !checkOut || checkOut <= checkIn) {
      setDateError("Check-out must be after check-in.");
      return;
    }

    const formData = new FormData(event.currentTarget);
    const serviceId = "service_b6aazcv";
    const templateId = "template_jpasgzp";
    const publicKey = "EAtLXdOrRafTFC1Wu";

    if (!serviceId || !templateId || !publicKey) {
      setError("Email delivery is not configured yet. Please try again later.");
      return;
    }

    setSending(true);
    setError("");

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          to_email: enquiryEmail,
          from_name: formData.get("name"),
          reply_to: formData.get("email"),
          phone: formData.get("phone"),
          check_in: formData.get("checkIn"),
          check_out: formData.get("checkOut"),
          guests: formData.get("guests"),
          message: formData.get("message"),
        },
        { publicKey },
      );
      setSent(true);
    } catch {
      setError("We couldn't send your enquiry. Please try again shortly.");
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="enquire" className="bg-[#e8e3d8] py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[.85fr_1.15fr] lg:px-8">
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
              <span>+91 7338362947</span>
            </div>

            <div className="flex items-center gap-3">
              <Mail size={16} />
              <span>kantharajnellibeedu@gmail.com</span>
            </div>

            <div className="flex items-center gap-3">
              <MapPin size={16} />
              <span>Kodachadri, Valur, Karnataka</span>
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
                  Thanks — your enquiry has been sent. We'll be in touch soon.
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
                <Field
                  label="Your name"
                  name="name"
                  placeholder="Name"
                  autoComplete="name"
                />

                <Field
                  label="Phone number"
                  name="phone"
                  placeholder="+91 98765 43210"
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                />
              </div>

              <div className="mt-5">
                <Field
                  label="Email"
                  name="email"
                  placeholder="you@example.com"
                  type="email"
                  autoComplete="email"
                />
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="checkIn" className="text-xs font-semibold">
                    Check in
                  </label>
                  <input
                    required
                    id="checkIn"
                    name="checkIn"
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(event) => {
                      const nextCheckIn = event.target.value;
                      setCheckIn(nextCheckIn);
                      if (checkOut && checkOut <= nextCheckIn) {
                        setCheckOut("");
                      }
                      setDateError("");
                    }}
                    className="mt-2 w-full rounded-2xl border border-ink/10 bg-cream px-4 py-3.5 text-sm outline-none focus:border-pine"
                  />
                </div>
                <div>
                  <label htmlFor="checkOut" className="text-xs font-semibold">
                    Check out
                  </label>
                  <input
                    required
                    id="checkOut"
                    name="checkOut"
                    type="date"
                    min={addCalendarDays(checkIn || today, 1)}
                    value={checkOut}
                    aria-invalid={Boolean(dateError)}
                    aria-describedby={dateError ? "date-error" : undefined}
                    onChange={(event) => {
                      setCheckOut(event.target.value);
                      setDateError("");
                    }}
                    className="mt-2 w-full rounded-2xl border border-ink/10 bg-cream px-4 py-3.5 text-sm outline-none focus:border-pine"
                  />
                </div>
              </div>

              {dateError && (
                <p id="date-error" role="alert" className="mt-2 text-sm text-red-700">
                  {dateError}
                </p>
              )}

              <fieldset className="mt-5 min-w-0 border-0 p-0">
                <legend className="text-xs font-semibold">Guests</legend>
                <div className="mt-2 flex min-h-14 items-center justify-between gap-4 rounded-2xl border border-ink/10 bg-cream px-4 py-2">
                  <span
                    aria-live="polite"
                    aria-atomic="true"
                    className="min-w-[7rem] text-sm font-medium"
                  >
                    {guestCount} {guestCount === 1 ? "guest" : "guests"}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      aria-label="Remove one guest"
                      disabled={guestCount <= minimumGuests}
                      onClick={() =>
                        setGuestCount((count) => Math.max(minimumGuests, count - 1))
                      }
                      className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus size={16} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Add one guest"
                      onClick={() => setGuestCount((count) => count + 1)}
                      className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pine"
                    >
                      <Plus size={16} aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <input type="hidden" name="guests" value={`${guestCount} guests`} />
              </fieldset>

              <div className="mt-5">
                <label className="text-xs font-semibold">Message</label>

                <textarea
                  required
                  name="message"
                  rows="4"
                  placeholder="Tell us what kind of stay you're dreaming about..."
                  className="mt-2 w-full resize-none rounded-2xl border border-ink/10 bg-cream px-4 py-3.5 text-sm outline-none focus:border-pine"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="btn-dark mt-6 w-full disabled:cursor-wait disabled:opacity-60"
              >
                {sending ? "Sending..." : "Send enquiry"}
                <Send size={16} />
              </button>

              {error && (
                <p role="alert" className="mt-3 text-center text-sm text-red-700">
                  {error}
                </p>
              )}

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