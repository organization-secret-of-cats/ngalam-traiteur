import { ArrowRight } from "lucide-react";
import Image from "next/image";

import { dishes } from "../../data/dishes";
import { landings, type Landing } from "../../data/landings";
import { localePath, type Locale } from "../../i18n/config";
import type { Dictionary } from "../../i18n/dictionaries";
import Reveal from "../Reveal";

// Four named dishes, different on each landing page.
function pickDishes(landing: Landing) {
  const seen = new Set<string>([landing.image]);
  const pool = dishes.filter((d) => {
    if (!d.name.fr || seen.has(d.image) || seen.has(d.name.fr)) return false;
    seen.add(d.image);
    seen.add(d.name.fr);
    return true;
  });
  const start = (landings.indexOf(landing) * 4) % pool.length;
  return Array.from({ length: 4 }, (_, i) => pool[(start + i) % pool.length]);
}

export default function LandingGallery({ landing, lang, t }: { landing: Landing; lang: Locale; t: Dictionary }) {
  const picks = pickDishes(landing);

  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="container-page">
        <Reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="eyebrow">{t.dishes.eyebrow}</span>
            <h2 className="section-title mt-5">{t.landing.galleryTitle}</h2>
          </div>
          <a href={`${localePath(lang)}#plats`} className="group inline-flex items-center gap-2 font-semibold text-brand-600">
            {t.landing.galleryLink}
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>

        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {picks.map((dish, i) => (
            <Reveal as="li" key={dish.id} delay={0.06 * i}>
              <figure className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-brand-50 sm:rounded-3xl">
                <Image
                  src={`/photos/1/${dish.image}`}
                  alt={`${dish.name[lang]} – Ngalam Traiteur`}
                  fill
                  sizes="(min-width: 1024px) 25vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-3 pt-10 font-display text-sm font-semibold text-white sm:p-5 sm:text-lg">
                  {dish.name[lang]}
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
