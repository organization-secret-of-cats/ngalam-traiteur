"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import { dishCategories, dishes, type Dish, type DishCategory } from "../data/dishes";
import type { Locale } from "../i18n/config";
import type { Dictionary } from "../i18n/dictionaries";
import Reveal from "./Reveal";

const PAGE_SIZE = 9;
// Varied heights give the grid a lively, magazine-like rhythm.
const aspects = ["aspect-[4/5]", "aspect-square", "aspect-[4/3]", "aspect-[3/4]", "aspect-[5/4]"];

type Filter = DishCategory | "all";

export default function DishesSection({ lang, t }: { lang: Locale; t: Dictionary["dishes"] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const list = useMemo(
    () => (filter === "all" ? dishes : dishes.filter((d) => d.category === filter)),
    [filter],
  );
  const shown = list.slice(0, visible);

  const label = (d: Dish) => d.name[lang] || t.categories[d.category];
  const alt = (d: Dish) => (d.name[lang] ? `${d.name[lang]} – Ngalam Traiteur` : t.fallbackAlt);

  const tabs: { key: Filter; label: string; count: number }[] = [
    { key: "all", label: t.all, count: dishes.length },
    ...dishCategories.map((c) => ({
      key: c,
      label: t.categories[c],
      count: dishes.filter((d) => d.category === c).length,
    })),
  ];

  return (
    <section id="plats" className="relative py-24 sm:py-32">
      <div className="container-page">
        <Reveal className="mx-auto mb-12 max-w-2xl text-center">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="section-title mt-5">{t.title}</h2>
          <p className="mt-5 text-lg text-ink-muted">{t.subtitle}</p>
        </Reveal>

        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {tabs.map((tab) => {
            const selected = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setFilter(tab.key);
                  setVisible(PAGE_SIZE);
                }}
                className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  selected ? "text-white" : "bg-white text-ink-soft shadow-soft hover:text-brand-600"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="dish-tab"
                    className="absolute inset-0 -z-0 rounded-full bg-brand-500"
                    transition={{ type: "spring", bounce: 0.25, duration: 0.5 }}
                  />
                )}
                <span className="relative">
                  {tab.label}
                  <span className={`ml-2 text-xs ${selected ? "text-brand-100" : "text-ink-muted"}`}>
                    {tab.count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        <ul key={filter} className="columns-2 gap-3 sm:gap-5 lg:columns-3">
          {shown.map((dish, i) => (
            <motion.li
              key={`${dish.id}-${filter}`}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: (i % PAGE_SIZE) * 0.05 }}
              className="mb-3 break-inside-avoid sm:mb-5"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(i)}
                className={`group relative block w-full overflow-hidden rounded-2xl bg-brand-50 sm:rounded-3xl shadow-soft ${
                  aspects[i % aspects.length]
                }`}
              >
                <Image
                  src={`/photos/1/${dish.image}`}
                  alt={alt(dish)}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute right-4 top-4 grid h-10 w-10 scale-75 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                  <Expand size={16} />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-3 text-left sm:p-5">
                  <span className="mb-2 hidden sm:inline-block rounded-full bg-brand-500/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    {t.categories[dish.category]}
                  </span>
                  <span className="block translate-y-1 font-display text-sm font-semibold leading-snug text-white sm:text-xl transition-transform duration-500 group-hover:translate-y-0">
                    {dish.name[lang]}
                  </span>
                </span>
              </button>
            </motion.li>
          ))}
        </ul>

        {visible < list.length && (
          <div className="mt-8 text-center">
            <button type="button" onClick={() => setVisible((v) => v + PAGE_SIZE)} className="btn-primary">
              {t.showMore}
              <span className="rounded-full bg-white/20 px-2 py-0.5 text-xs">+{list.length - visible}</span>
            </button>
          </div>
        )}
      </div>

      <Lightbox
        items={shown}
        index={openIndex}
        onIndex={setOpenIndex}
        label={label}
        alt={alt}
        category={(d) => t.categories[d.category]}
        t={t}
      />
    </section>
  );
}

interface LightboxProps {
  items: Dish[];
  index: number | null;
  onIndex: (i: number | null) => void;
  label: (d: Dish) => string;
  alt: (d: Dish) => string;
  category: (d: Dish) => string;
  t: Dictionary["dishes"];
}

function Lightbox({ items, index, onIndex, label, alt, category, t }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = index !== null;
  const dish = open ? items[index] : null;

  const step = useCallback(
    (delta: number) => {
      if (index === null) return;
      onIndex((index + delta + items.length) % items.length);
    },
    [index, items.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onIndex(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onIndex, step]);

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={label(dish)}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/90 p-4 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onIndex(null)}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => onIndex(null)}
            aria-label={t.close}
            className="absolute right-4 top-4 z-10 rounded-full bg-white/10 p-3 text-white transition hover:bg-white hover:text-ink"
          >
            <X size={22} />
          </button>

          {items.length > 1 && (
            <>
              <NavButton side="left" label={t.prev} onClick={() => step(-1)} />
              <NavButton side="right" label={t.next} onClick={() => step(1)} />
            </>
          )}

          <motion.figure
            key={dish.id + dish.image}
            className="relative w-full max-w-5xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-[60vh] sm:h-[72vh]">
              <Image src={`/photos/1/${dish.image}`} alt={alt(dish)} fill sizes="90vw" className="object-contain" />
            </div>
            <figcaption className="mt-5 text-center text-white">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-300">{category(dish)}</span>
              <span className="mt-1 block font-display text-2xl sm:text-3xl">{label(dish)}</span>
              <span className="mt-2 block text-sm text-white/50">
                {(index ?? 0) + 1} / {items.length}
              </span>
            </figcaption>
          </motion.figure>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function NavButton({ side, label, onClick }: { side: "left" | "right"; label: string; onClick: () => void }) {
  const Icon = side === "left" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`absolute top-1/2 z-10 -translate-y-1/2 rounded-full bg-white/10 p-3 text-white transition hover:bg-white hover:text-ink ${
        side === "left" ? "left-2 sm:left-6" : "right-2 sm:right-6"
      }`}
    >
      <Icon size={26} />
    </button>
  );
}
