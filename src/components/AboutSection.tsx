import { CalendarHeart, HandPlatter, Sparkles } from "lucide-react";
import Image from "next/image";

import CHEF from "../assets/chef.jpg";
import LOGO from "../assets/logo.png";
import { business } from "../config/site";
import type { Dictionary } from "../i18n/dictionaries";
import Reveal from "./Reveal";

const whyIcons = [CalendarHeart, HandPlatter, Sparkles];

export default function AboutSection({ t, why }: { t: Dictionary["about"]; why: Dictionary["why"] }) {
  return (
    <section id="a-propos" className="relative bg-white py-24 sm:py-32">
      <div className="container-page grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div aria-hidden className="absolute -inset-4 -rotate-3 rounded-[2.5rem] bg-brand-100" />
          <div aria-hidden className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full border-[10px] border-dashed border-brand-200 animate-[spin_40s_linear_infinite]" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift">
            <Image
              src={CHEF}
              alt={t.imageAlt}
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover object-top"
            />
          </div>
          <div className="absolute -right-4 bottom-10 flex animate-float items-center gap-3 rounded-2xl bg-white p-3 pr-5 shadow-lift sm:-right-8">
            <Image src={LOGO} alt="" width={48} height={48} className="h-12 w-12" />
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-ink-muted">{t.badge}</p>
              <p className="font-display text-3xl font-semibold leading-none text-brand-600">
                {business.foundingYear}
              </p>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <span className="eyebrow">{t.eyebrow}</span>
            <h2 className="section-title mt-5">{t.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft">{t.p1}</p>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">{t.p2}</p>
            <p className="mt-8 font-display text-2xl italic text-brand-600">— {t.signature}</p>
          </Reveal>

          <ul className="mt-12 grid gap-4 sm:grid-cols-3">
            {why.items.map((item, i) => {
              const Icon = whyIcons[i];
              return (
                <Reveal as="li" key={item.title} delay={0.1 * i} className="rounded-2xl bg-cream p-5">
                  <Icon className="text-brand-500" size={28} />
                  <p className="mt-3 font-display text-lg font-semibold">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">{item.text}</p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
