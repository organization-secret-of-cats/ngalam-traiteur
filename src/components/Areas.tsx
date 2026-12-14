import { MapPin, Navigation } from "lucide-react";

import { business, serviceDepartments } from "../config/site";
import { cityLandings } from "../data/landings";
import { localePath, type Locale } from "../i18n/config";
import type { Dictionary } from "../i18n/dictionaries";
import Reveal from "./Reveal";

// OpenStreetMap embed: a real map from Bailly to Paris. No cookies, so no
// consent banner needed. The bbox is centred on the address so our own red
// pin, drawn at the centre of the frame, sits exactly on it. The map is not
// draggable, otherwise the map would move under the pin.
const { latitude: lat, longitude: lon } = business.geo;
const f = (n: number) => n.toFixed(4);
const MAP_SRC =
  "https://www.openstreetmap.org/export/embed.html" +
  `?bbox=${f(lon - 0.3)}%2C${f(lat - 0.085)}%2C${f(lon + 0.3)}%2C${f(lat + 0.085)}` +
  "&layer=mapnik";

export default function Areas({ lang, t }: { lang: Locale; t: Dictionary["areas"] }) {
  const base = localePath(lang) === "/" ? "" : localePath(lang);

  return (
    <section id="zones" className="relative py-24 sm:py-32">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="eyebrow">
            <MapPin size={14} />
            {t.eyebrow}
          </span>
          <h2 className="section-title mt-5">{t.title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">{t.text}</p>

          <p className="mt-10 font-display text-lg font-semibold">{t.listTitle}</p>
          <ul className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {serviceDepartments.map((d) => (
              <li key={d.code} className="rounded-2xl bg-white px-4 py-3 ring-1 ring-brand-100">
                <span className="block font-display text-2xl font-semibold leading-none text-brand-600">{d.code}</span>
                <span className="mt-1.5 block text-sm font-semibold text-ink-soft">{d.name}</span>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-sm font-semibold text-ink">{t.citiesLabel}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {cityLandings.map((l) => (
              <li key={l.id}>
                <a
                  href={`${base}/${l.slug[lang]}`}
                  className="block rounded-full border border-brand-200 bg-white px-3.5 py-1.5 text-[13px] font-semibold text-ink-soft transition-colors hover:border-brand-500 hover:bg-brand-500 hover:text-white"
                >
                  {l.city!.name}
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-ink-muted">{t.more}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="rounded-[2rem] bg-white p-2.5 shadow-lift ring-1 ring-brand-100">
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-brand-50 sm:aspect-[4/3.4]">
              {/* Oversized and centred so the zoom buttons fall outside the frame. */}
              <iframe
                src={MAP_SRC}
                title={t.mapLabel}
                loading="lazy"
                tabIndex={-1}
                className="pointer-events-none absolute -inset-16 h-[calc(100%+8rem)] w-[calc(100%+8rem)] border-0"
              />
              <RedPin label={business.name} />
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-0 right-0 rounded-tl-lg bg-white/85 px-2 py-0.5 text-[10px] text-ink-muted hover:text-ink"
              >
                © OpenStreetMap
              </a>
            </div>
            <a
              href={business.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-2xl p-3 pt-4 transition-colors hover:bg-cream"
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-500 text-white">
                <Navigation size={20} />
              </span>
              <span className="min-w-0">
                <span className="block truncate font-semibold text-ink">
                  {business.address.street}, {business.address.postalCode} {business.address.city}
                </span>
                <span className="text-sm font-semibold text-brand-600 group-hover:underline">{t.map} →</span>
              </span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

// Map pin whose tip sits at the centre of the map frame.
function RedPin({ label }: { label: string }) {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/2">
      <span className="absolute left-0 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-red-500/50" />
      <span className="absolute left-0 top-0 h-2.5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-[50%] bg-black/25 blur-[1px]" />
      <svg
        viewBox="0 0 32 44"
        className="absolute bottom-0 left-0 h-11 w-8 -translate-x-1/2 drop-shadow-md"
        aria-hidden
      >
        <path
          d="M16 0C7.2 0 0 7 0 15.7 0 27.5 16 44 16 44s16-16.5 16-28.3C32 7 24.8 0 16 0z"
          fill="#DC2626"
          stroke="#fff"
          strokeWidth="2"
        />
        <circle cx="16" cy="15.5" r="5.5" fill="#fff" />
      </svg>
      <span className="absolute bottom-12 left-0 -translate-x-1/2 whitespace-nowrap rounded-full bg-white px-3 py-1 text-xs font-bold text-ink shadow-soft">
        {label}
      </span>
    </div>
  );
}
