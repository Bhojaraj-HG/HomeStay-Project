
import React, { useState } from "react";
import {
  Menu,
  Trees,
  X,
} from "lucide-react";
export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = ["Stay", "Explore", "Transport", "Gallery", "Story"];

  return (
    <header className="fixed left-0 right-0 top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/15 bg-ink/90 px-4 py-3 text-white shadow-lg backdrop-blur-xl sm:px-6">
        <a href="#home" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
            <Trees size={18} />
          </span>

          <span className="display text-xl font-semibold tracking-tight">
            KodachadriStays
          </span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm text-white/75 transition hover:text-white"
            >
              {item}
            </a>
          ))}

          <a
            href="#enquire"
            className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink"
          >
            Enquire
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="grid h-10 w-10 place-items-center rounded-full bg-white/10 md:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>

      {open && (
        <div className="mx-auto mt-2 max-w-7xl rounded-3xl bg-ink p-4 text-white shadow-xl md:hidden">
          {[...links, "Enquire"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="block rounded-2xl px-4 py-3 text-sm text-white/80 hover:bg-white/10"
            >
              {item}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}