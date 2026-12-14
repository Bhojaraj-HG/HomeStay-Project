import React, { useState } from "react";
import {
  ChevronDown,
} from "lucide-react";
import {faqs} from "../../data/faqs"

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="mx-auto max-w-4xl px-6 py-16 lg:py-20">
      <p className="eyebrow text-center">Good to know</p>

      <h2 className="display mt-3 text-center text-5xl font-semibold">
        Before you come
      </h2>

      <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
        {faqs.map((item, index) => (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpen(open === index ? -1 : index)}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className="font-semibold">{item.question}</span>

              <ChevronDown
                className={`shrink-0 transition ${
                  open === index ? "rotate-180" : ""
                }`}
              />
            </button>

            {open === index && (
              <p className="max-w-3xl pb-6 text-sm leading-7 text-ink/55">
                {item.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}