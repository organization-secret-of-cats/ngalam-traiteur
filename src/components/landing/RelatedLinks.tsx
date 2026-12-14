import { MapPin, Sparkles } from "lucide-react";

import { cityLandings, serviceLandings, type Landing } from "../../data/landings";
import { localePath, type Locale } from "../../i18n/config";
import type { Dictionary } from "../../i18n/dictionaries";
import Reveal from "../Reveal";

// Internal links to the other town and service pages.
export default function RelatedLinks({
  current,
  lang,
  t,
}: {
  current: Landing;
  lang: Locale;
  t: Dictionary["landing"];
}) {
  const base = localePath(lang) === "/" ? "" : localePath(lang);
  const groups = [
    { title: t.relatedCities, Icon: MapPin, items: cityLandings },
    { title: t.relatedServices, Icon: Sparkles, items: serviceLandings },
  ];

  return (
    <section className="py-20">
      <div className="container-page grid gap-10 md:grid-cols-2">
        {groups.map(({ title, Icon, items }) => (
          <Reveal key={title}>
            <h2 className="flex items-center gap-2 font-display text-2xl font-semibold">
              <Icon size={20} className="text-brand-500" />
              {title}
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {items
                .filter((l) => l.id !== current.id)
                .map((l) => (
                  <li key={l.id}>
                    <a
                      href={`${base}/${l.slug[lang]}`}
                      className="block rounded-full border border-brand-200 bg-white px-4 py-2 text-sm font-semibold text-ink-soft transition-colors hover:border-brand-500 hover:bg-brand-500 hover:text-white"
                    >
                      {l.content[lang].navLabel}
                    </a>
                  </li>
                ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
