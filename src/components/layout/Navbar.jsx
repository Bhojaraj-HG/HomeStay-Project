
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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/95 text-white shadow-lg backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-2">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
            <Trees size={18} />
          </span>

          <span className="display text-xl font-semibold tracking-tight">
            Kodachadri Stays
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
        <div className="mx-4 mt-2 rounded-2xl bg-ink p-3 text-white shadow-xl sm:mx-6 md:hidden">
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