"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import LOGO from "../assets/logo.png";
import { localePath, locales, type Locale } from "../i18n/config";
import type { Dictionary } from "../i18n/dictionaries";

interface HeaderProps {
  lang: Locale;
  t: Dictionary["nav"];
  // URL of the current page in each language (for the language switch).
  langPaths?: Record<Locale, string>;
}

export default function Header({ lang, t, langPaths }: HeaderProps) {
  const home = localePath(lang);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");

  const items = [
    { id: "services", label: t.services },
    { id: "plats", label: t.dishes },
    { id: "a-propos", label: t.about },
    { id: "zones", label: t.areas },
    { id: "faq", label: t.faq },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav item of the section currently in view.
  useEffect(() => {
    const sections = ["accueil", "services", "plats", "a-propos", "zones", "faq", "contact"]
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? "bg-cream/90 shadow-soft backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="container-page flex h-20 items-center justify-between gap-6">
        <a href={`${home}#accueil`} className="group flex items-center gap-2 sm:gap-3" onClick={() => setOpen(false)}>
          <Image
            src={LOGO}
            alt=""
            width={48}
            height={48}
            priority
            className="h-10 w-10 transition-transform duration-500 group-hover:rotate-12 sm:h-12 sm:w-12"
          />
          <span
            className={`whitespace-nowrap font-display text-lg font-semibold tracking-tight transition-colors sm:text-xl ${
              solid ? "text-ink" : "text-white"
            }`}
          >
            Ngalam <span className="italic text-brand-500">Traiteur</span>
          </span>
        </a>

        <nav aria-label="Navigation" className="hidden items-center gap-1 lg:flex">
          {items.map((item) => (
            <a
              key={item.id}
              href={`${home}#${item.id}`}
              className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                active === item.id
                  ? solid
                    ? "text-brand-600"
                    : "text-brand-300"
                  : solid
                    ? "text-ink-soft hover:text-brand-600"
                    : "text-white/85 hover:text-white"
              }`}
            >
              {item.label}
              <span
                className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-brand-500 transition-transform duration-300 ${
                  active === item.id ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <LangSwitch lang={lang} label={t.language} solid={solid} paths={langPaths} />
          <a href="#contact" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
            {t.cta}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.closeMenu : t.openMenu}
            className={`rounded-full p-2 transition-colors lg:hidden ${solid ? "text-ink" : "text-white"}`}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={`overflow-hidden transition-[max-height,opacity] duration-500 lg:hidden ${
          open ? "max-h-[32rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav aria-label="Navigation" className="container-page flex flex-col gap-1 pb-6 pt-2">
          {items.map((item) => (
            <a
              key={item.id}
              href={`${home}#${item.id}`}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 font-display text-2xl text-ink transition-colors hover:bg-brand-50 hover:text-brand-600"
            >
              {item.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)} className="btn-primary mt-3">
            {t.cta}
          </a>
        </nav>
      </div>
    </header>
  );
}

function LangSwitch({
  lang,
  label,
  solid,
  paths,
}: {
  lang: Locale;
  label: string;
  solid: boolean;
  paths?: Record<Locale, string>;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className={`flex rounded-full p-1 text-xs font-bold transition-colors ${
        solid ? "bg-ink/5" : "bg-white/15 backdrop-blur"
      }`}
    >
      {locales.map((l) => (
        <a
          key={l}
          href={paths?.[l] ?? localePath(l)}
          hrefLang={l}
          lang={l}
          aria-current={l === lang ? "true" : undefined}
          className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
            l === lang
              ? "bg-brand-500 text-white"
              : solid
                ? "text-ink-soft hover:text-brand-600"
                : "text-white/80 hover:text-white"
          }`}
        >
          {l}
        </a>
      ))}
    </div>
  );
}
