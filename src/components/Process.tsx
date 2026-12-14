import { ArrowRight } from "lucide-react";

import type { Dictionary } from "../i18n/dictionaries";
import Reveal from "./Reveal";

export default function Process({ t, cta }: { t: Dictionary["process"]; cta: string }) {
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-cream sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, #FCD48F 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />
      <div className="container-page relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow !bg-white/10 !text-brand-200">{t.eyebrow}</span>
          <h2 className="section-title mt-5 !text-cream">{t.title}</h2>
        </Reveal>

        <div className="relative mt-16">
          <div
            aria-hidden
            className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-brand-400/40 md:block"
          />
        <ol className="relative grid gap-10 md:grid-cols-3 md:gap-8">
          {t.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={0.15 * i} className="relative text-center">
              <span className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-brand-500 font-display text-3xl font-semibold text-white shadow-[0_0_0_10px_rgba(245,158,27,0.15)]">
                {i + 1}
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold">{step.title}</h3>
              <p className="mx-auto mt-3 max-w-xs leading-relaxed text-cream/70">{step.text}</p>
            </Reveal>
          ))}
        </ol>
        </div>

        <Reveal className="mt-14 text-center" delay={0.3}>
          <a href="#contact" className="btn-primary group">
            {cta}
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
