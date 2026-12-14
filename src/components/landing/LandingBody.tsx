import { Check } from "lucide-react";

import type { LandingContent } from "../../data/landings";
import Reveal from "../Reveal";

export default function LandingBody({ content, whyTitle }: { content: LandingContent; whyTitle: string }) {
  return (
    <section className="bg-white py-24 sm:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        <Reveal>
          <h2 className="section-title">{content.bodyTitle}</h2>
          {content.body.map((p) => (
            <p key={p.slice(0, 24)} className="mt-6 text-lg leading-relaxed text-ink-soft">
              {p}
            </p>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[2rem] bg-cream p-8 ring-1 ring-brand-100">
            <h3 className="font-display text-2xl font-semibold">{whyTitle}</h3>
            <ul className="mt-6 space-y-5">
              {content.highlights.map((h) => (
                <li key={h.title} className="flex gap-4">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-500 text-white">
                    <Check size={15} strokeWidth={3} />
                  </span>
                  <span>
                    <span className="block font-semibold text-ink">{h.title}</span>
                    <span className="mt-0.5 block text-sm leading-relaxed text-ink-muted">{h.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
