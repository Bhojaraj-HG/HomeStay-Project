/* -------------------------------------------------------------------------- */
/* FOOTER                                                                     */
/* -------------------------------------------------------------------------- */
import {
  Trees,
} from "lucide-react";
export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-end sm:justify-between lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
              <Trees size={18} />
            </span>

            <span className="display text-xl font-semibold">
              Whispering Pines
            </span>
          </div>

          <p className="mt-4 max-w-sm text-xs leading-5 text-white/40">
            A fictional portfolio homestay concept. Built as a single-page
            React + Vite + Tailwind experience.
          </p>
        </div>

        <div className="text-right text-xs text-white/40">
          © 2026 Whispering Pines
          <br />
          Chikmagalur, Karnataka
        </div>
      </div>
    </footer>
  );
}
