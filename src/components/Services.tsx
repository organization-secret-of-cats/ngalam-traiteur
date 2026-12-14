import { ArrowUpRight } from "lucide-react";
import Image, { type StaticImageData } from "next/image";

import ICON_BUFFET from "../icons/buffet.png";
import ICON_DELIVERY from "../icons/delivery.png";
import ICON_EVENT from "../icons/event.png";
import ICON_MARIAGE from "../icons/mariage.png";
import ICON_SERVICE from "../icons/service.png";
import { landingById, serviceKeyToLanding } from "../data/landings";
import { localePath, type Locale } from "../i18n/config";
import type { Dictionary } from "../i18n/dictionaries";
import Reveal from "./Reveal";

const icons: Record<string, StaticImageData> = {
  mariage: ICON_MARIAGE,
  buffet: ICON_BUFFET,
  event: ICON_EVENT,
  service: ICON_SERVICE,
  delivery: ICON_DELIVERY,
};

export default function Services({ lang, t }: { lang: Locale; t: Dictionary["services"] }) {
  const [featured, ...rest] = t.items;
  const base = localePath(lang) === "/" ? "" : localePath(lang);
  // Link a service card to its landing page when there is one.
  const hrefFor = (key: string) => {
    const page = landingById(serviceKeyToLanding[key] ?? "");
    return page ? `${base}/${page.slug[lang]}` : "#contact";
  };

  return (
    <section id="services" className="relative overflow-hidden py-24 sm:py-32">
      <Blob className="-left-40 top-10 bg-brand-200/50" />
      <Blob className="-right-40 bottom-0 bg-sage/20" />

      <div className="container-page relative">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="section-title mt-5">{t.title}</h2>
          <p className="mt-5 text-lg text-ink-muted">{t.subtitle}</p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {/* Featured: weddings, with a photo */}
          <Reveal className="md:col-span-2 lg:col-span-1 lg:row-span-2">
            <a
              href={hrefFor(featured.key)}
              className="group relative flex h-full min-h-[420px] flex-col justify-end overflow-hidden rounded-[2rem] p-8 text-white shadow-lift"
            >
              <Image
                src="/photos/1/20230102_001236.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
              <span className="mb-auto grid h-14 w-14 place-items-center rounded-2xl bg-white p-2 shadow-soft">
                <Image src={icons[featured.key]} alt="" className="h-full w-full object-contain" />
              </span>
              <h3 className="font-display text-4xl font-semibold">{featured.title}</h3>
              <p className="mt-3 max-w-sm text-white/85">{featured.text}</p>
              <ArrowUpRight
                className="absolute right-8 top-8 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                size={28}
              />
            </a>
          </Reveal>

          {rest.map((item, i) => (
            <Reveal key={item.key} delay={0.08 * (i + 1)}>
              <a
                href={hrefFor(item.key)}
                className="group relative block h-full overflow-hidden rounded-[2rem] border border-brand-100 bg-white p-7 shadow-soft transition duration-500 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-lift"
              >
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-50 transition-transform duration-700 group-hover:scale-[2.2]" />
                <div className="relative">
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white p-2 shadow-soft ring-1 ring-brand-100 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Image src={icons[item.key]} alt="" className="h-full w-full object-contain" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-ink">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-muted">{item.text}</p>
                </div>
                <ArrowUpRight
                  size={22}
                  className="absolute right-7 top-7 text-brand-300 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-600"
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Blob({ className }: { className: string }) {
  return <div aria-hidden className={`pointer-events-none absolute h-96 w-96 rounded-full blur-3xl ${className}`} />;
}
