"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

import HERO_BUFFET from "../assets/hero-buffet.jpg";
import HERO_DESSERT from "../assets/hero-dessert.jpg";
import HERO_PLATE from "../assets/hero-plate.jpg";
import type { Dictionary } from "../i18n/dictionaries";

const images = [HERO_BUFFET, HERO_PLATE, HERO_DESSERT];
const INTERVAL_MS = 6500;

export default function Hero({ t }: { t: Dictionary["hero"] }) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  const go = useCallback((i: number) => setCurrent((i + images.length) % images.length), []);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => go(current + 1), INTERVAL_MS);
    return () => clearTimeout(id);
  }, [current, paused, reduce, go]);

  const fadeUp = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="accueil"
      aria-roledescription="carousel"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink pb-28 pt-24 text-white"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {images.map((img, i) => (
        <div
          key={i}
          aria-hidden={i !== current}
          className={`absolute inset-0 -z-20 transition-opacity duration-[1400ms] ease-out ${
            i === current ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={img}
            alt={t.slides[i]}
            fill
            priority={i === 0}
            placeholder="blur"
            sizes="100vw"
            quality={80}
            className={`object-cover ${i === current ? "animate-kenburns" : ""}`}
          />
        </div>
      ))}

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/60 to-ink/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink/70 to-transparent" />

      <div className="container-page">
        <div className="max-w-2xl">
          <motion.p
            {...fadeUp(0.1)}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-brand-200 backdrop-blur"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-400" />
            {t.eyebrow}
          </motion.p>

          <motion.h1
            {...fadeUp(0.25)}
            className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {t.titleA}
            <span className="block italic text-brand-300">{t.titleB}</span>
          </motion.h1>

          <motion.p {...fadeUp(0.4)} className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            {t.subtitle}
          </motion.p>

          <motion.div {...fadeUp(0.55)} className="mt-9 flex flex-wrap gap-4">
            <a href="#contact" className="btn-primary group">
              {t.ctaPrimary}
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            <a href="#plats" className="btn-ghost">
              {t.ctaSecondary}
            </a>
          </motion.div>

          <motion.ul {...fadeUp(0.7)} className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-white/80">
            {t.badges.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-brand-500 text-white">
                  <Check size={12} strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </motion.ul>
        </div>
      </div>

      <SpinningBadge text={t.badges[0]} />

      {/* Slide controls */}
      <div className="absolute inset-x-0 bottom-6 sm:bottom-8">
        <div className="container-page flex items-end justify-between gap-6">
          <div className="flex flex-1 items-center gap-3">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => go(i)}
                aria-label={`${t.goTo} ${i + 1}: ${t.slides[i]}`}
                aria-current={i === current}
                className="group flex max-w-[11rem] flex-1 flex-col gap-2 text-left"
              >
                <span className="relative h-1 w-full overflow-hidden rounded-full bg-white/25">
                  <span
                    key={`${current}-${paused}`}
                    className={`absolute inset-y-0 left-0 rounded-full bg-brand-400 ${
                      i === current ? "w-full" : "w-0"
                    }`}
                    style={
                      i === current && !paused && !reduce
                        ? { animation: `heroProgress ${INTERVAL_MS}ms linear` }
                        : undefined
                    }
                  />
                </span>
                <span
                  className={`hidden text-xs font-semibold transition-colors sm:block ${
                    i === current ? "text-white" : "text-white/50 group-hover:text-white/80"
                  }`}
                >
                  0{i + 1} · {t.slides[i]}
                </span>
              </button>
            ))}
          </div>
          <div className="hidden gap-2 sm:flex">
            <button
              type="button"
              onClick={() => go(current - 1)}
              aria-label={t.prev}
              className="rounded-full border border-white/30 bg-white/10 p-2.5 backdrop-blur transition hover:bg-white hover:text-ink"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => go(current + 1)}
              aria-label={t.next}
              className="rounded-full border border-white/30 bg-white/10 p-2.5 backdrop-blur transition hover:bg-white hover:text-ink"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <style>{`@keyframes heroProgress { from { width: 0 } to { width: 100% } }`}</style>
    </section>
  );
}

function SpinningBadge({ text }: { text: string }) {
  const label = `NGALAM TRAITEUR • ${text.toUpperCase()} •`;
  return (
    <div aria-hidden className="pointer-events-none absolute right-[8%] top-1/2 hidden -translate-y-1/2 xl:block">
      <div className="relative h-44 w-44 animate-float">
        <svg viewBox="0 0 200 200" className="h-full w-full animate-[spin_22s_linear_infinite]">
          <defs>
            <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
          </defs>
          <circle cx="100" cy="100" r="98" fill="rgba(31,22,17,0.45)" />
          <text fill="#FCD48F" fontSize="15" fontWeight="700">
            <textPath href="#badge-circle" textLength="486" lengthAdjust="spacing">
              {label}
            </textPath>
          </text>
        </svg>
        <span className="absolute inset-0 grid place-items-center font-display text-4xl italic text-white">
          2004
        </span>
      </div>
    </div>
  );
}
