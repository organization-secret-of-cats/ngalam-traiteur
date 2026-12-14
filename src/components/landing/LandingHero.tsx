import { ArrowRight, ChevronRight, Phone } from "lucide-react";
import Image from "next/image";

import { business } from "../../config/site";
import type { Landing } from "../../data/landings";
import { localePath, type Locale } from "../../i18n/config";

interface Props {
  landing: Landing;
  lang: Locale;
  homeLabel: string;
  cta: string;
  callLabel: string;
}

export default function LandingHero({ landing, lang, homeLabel, cta, callLabel }: Props) {
  const c = landing.content[lang];

  return (
    <section id="accueil" className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-ink pb-16 pt-32 text-white sm:pb-20">
      <Image
        src={`/photos/1/${landing.image}`}
        alt={c.h1}
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/30" />

      <div className="container-page">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
            <li>
              <a href={localePath(lang)} className="hover:text-white">
                {homeLabel}
              </a>
            </li>
            <li aria-hidden>
              <ChevronRight size={14} />
            </li>
            <li aria-current="page" className="font-semibold text-white">
              {c.navLabel}
            </li>
          </ol>
        </nav>

        <p className="mb-4 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-200 backdrop-blur">
          {c.eyebrow}
        </p>
        <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
          {c.h1}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">{c.intro}</p>

        <div className="mt-9 flex flex-wrap gap-4">
          <a href="#contact" className="btn-primary group">
            {cta}
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a href={business.phones[0].href} className="btn-ghost">
            <Phone size={16} />
            {callLabel} · {business.phones[0].display}
          </a>
        </div>
      </div>
    </section>
  );
}
