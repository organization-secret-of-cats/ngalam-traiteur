import { Phone, Plus } from "lucide-react";

import { business } from "../config/site";
import type { Dictionary } from "../i18n/dictionaries";
import Reveal from "./Reveal";

export default function Faq({ t, callLabel }: { t: Dictionary["faq"]; callLabel: string }) {
  return (
    <section id="faq" className="bg-white py-24 sm:py-32">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="lg:sticky lg:top-28 lg:self-start">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="section-title mt-5">{t.title}</h2>
          <a href={business.phones[0].href} className="btn-primary mt-8">
            <Phone size={18} />
            {callLabel} · {business.phones[0].display}
          </a>
        </Reveal>

        <div className="space-y-4">
          {t.items.map((item, i) => (
            <Reveal key={item.q} delay={0.06 * i}>
              <details
                className="group rounded-3xl border border-brand-100 bg-cream px-6 transition-colors open:bg-brand-50"
                open={i === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-brand-600 shadow-soft transition-transform duration-300 group-open:rotate-45 group-open:bg-brand-500 group-open:text-white">
                    <Plus size={18} />
                  </span>
                </summary>
                <p className="pb-6 leading-relaxed text-ink-soft">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
