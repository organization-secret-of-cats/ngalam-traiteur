"use client";

import {
  AlertCircle, CalendarDays, CheckCircle, Clock, Loader2, Mail, MapPin, MessageSquareText, Phone, Send,
  ShieldCheck, User, Users,
} from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";

import HERO_BUFFET from "../assets/hero-buffet.jpg";
import ICON_CARD from "../icons/card.png";
import ICON_MONEY from "../icons/money.png";
import { business } from "../config/site";
import type { Locale } from "../i18n/config";
import type { Dictionary } from "../i18n/dictionaries";
import Reveal from "./Reveal";

// ─── Spam protection ────────────────────────────────────────────────────────

/** 1. Honeypot field: bots fill it, humans never see it. */
const HONEYPOT_FIELD = "website";

/** 2. Rate limit: max 3 submissions, then a random 15–30 min cooldown. */
const RATE_LIMIT = 3;
const RL_KEY = "contact_rl";

interface RLData {
  count: number;
  windowStart: number;
  cooldownMs: number;
}

function randomCooldownMs(): number {
  const min = 15 * 60 * 1000;
  const max = 30 * 60 * 1000;
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRLData(): RLData {
  try {
    const raw = localStorage.getItem(RL_KEY);
    if (raw) return JSON.parse(raw) as RLData;
  } catch {}
  return { count: 0, windowStart: Date.now(), cooldownMs: randomCooldownMs() };
}

function getRemainingCooldownMs(): number {
  const { count, windowStart, cooldownMs } = getRLData();
  if (count < RATE_LIMIT) return 0;
  return Math.max(0, cooldownMs - (Date.now() - windowStart));
}

function incrementRLCount() {
  try {
    const { count, windowStart, cooldownMs } = getRLData();
    const expired = Date.now() - windowStart >= cooldownMs;
    localStorage.setItem(
      RL_KEY,
      JSON.stringify({
        count: expired ? 1 : count + 1,
        windowStart: expired ? Date.now() : windowStart,
        cooldownMs: expired ? randomCooldownMs() : cooldownMs,
      }),
    );
  } catch {}
}

function formatCountdown(ms: number): string {
  const totalSec = Math.ceil(ms / 1000);
  return `${Math.floor(totalSec / 60)}:${String(totalSec % 60).padStart(2, "0")}`;
}

/** 3. Time gate: the form must be on screen for a few seconds before submit. */
const MIN_FILL_TIME_MS = 3000;

/** 4. Disposable email domains. */
const DISPOSABLE_DOMAINS = [
  "mailinator.com", "guerrillamail.com", "10minutemail.com", "tempmail.com",
  "throwam.com", "yopmail.com", "sharklasers.com", "guerrillamailblock.com",
  "grr.la", "guerrillamail.info", "spam4.me", "trashmail.com", "trashmail.me",
  "trashmail.net", "dispostable.com", "maildrop.cc", "spamgourmet.com",
];

function isDisposableEmail(email: string): boolean {
  return DISPOSABLE_DOMAINS.includes(email.split("@")[1]?.toLowerCase() || "");
}

/** 5. Obvious spam content. */
const SPAM_PATTERNS = [
  /\b(casino|viagra|crypto|bitcoin|nft|loan|prize|winner|click here|buy now)\b/i,
  /https?:\/\//i,
];

function hasSpamContent(text: string): boolean {
  return SPAM_PATTERNS.some((p) => p.test(text));
}

// ─── Component ──────────────────────────────────────────────────────────────

interface FormState {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guests: string;
  message: string;
  [HONEYPOT_FIELD]: string;
}

const EMPTY: FormState = { name: "", email: "", phone: "", eventType: "", eventDate: "", guests: "", message: "", [HONEYPOT_FIELD]: "" };

type Status = "idle" | "loading" | "success" | "error";

export default function ContactSection({ lang, t }: { lang: Locale; t: Dictionary["contact"] }) {
  const [formData, setFormData] = useState<FormState>(EMPTY);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [cooldownRemaining, setCooldownRemaining] = useState(0);
  const [today, setToday] = useState<string>();

  const formLoadTime = useRef<number>(Date.now());
  const isSubmitted = status === "success";
  const isRateLimited = cooldownRemaining > 0;

  // Browser-only values are read after mount to keep server and client HTML identical.
  useEffect(() => {
    formLoadTime.current = Date.now();
    setCooldownRemaining(getRemainingCooldownMs());
    setToday(new Date().toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    if (!isRateLimited) return;
    const id = setInterval(() => {
      const remaining = getRemainingCooldownMs();
      setCooldownRemaining(remaining);
      if (remaining <= 0) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, [isRateLimited]);

  const validate = useCallback((): boolean => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    const e = t.errors;

    if (formData.name.trim().length < 2) errors.name = e.name;

    if (!formData.email.trim()) errors.email = e.emailRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) errors.email = e.emailInvalid;
    else if (isDisposableEmail(formData.email)) errors.email = e.emailDisposable;

    if (formData.phone && !/^[+\d\s\-()]{6,20}$/.test(formData.phone)) errors.phone = e.phone;

    if (formData.message.trim().length < 10) errors.message = e.messageShort;
    else if (hasSpamContent(formData.message)) errors.message = e.messageSpam;

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }, [formData, t.errors]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (formData[HONEYPOT_FIELD]) return;

    if (Date.now() - formLoadTime.current < MIN_FILL_TIME_MS) {
      setStatus("error");
      setErrorMessage(t.errors.tooFast);
      return;
    }

    const remaining = getRemainingCooldownMs();
    if (remaining > 0) {
      setCooldownRemaining(remaining);
      return;
    }

    if (!validate()) return;

    setStatus("loading");
    setErrorMessage("");

    try {
      const { [HONEYPOT_FIELD]: _hp, ...payload } = formData;
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, lang }),
      });

      if (!response.ok) {
        setStatus("error");
        setErrorMessage(t.errors.send);
        return;
      }

      incrementRLCount();
      setCooldownRemaining(getRemainingCooldownMs());
      setStatus("success");
      setFormData(EMPTY);
      setFieldErrors({});
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error) {
      setStatus("error");
      setErrorMessage(t.errors.network);
      console.error("Submit error:", error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof FormState]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const inputCls = (field: keyof FormState) =>
    `w-full rounded-2xl border pl-11 pr-4 py-3.5 text-sm font-medium text-ink outline-none transition placeholder:text-ink-muted/60 ${
      fieldErrors[field]
        ? "border-berry/60 bg-berry/5 focus:ring-4 focus:ring-berry/15"
        : "border-transparent bg-cream hover:border-brand-200 focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-100"
    }`;

  const labelCls = "mb-1.5 block text-xs font-bold uppercase tracking-wider text-ink-muted";
  const iconCls = "pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brand-500";
  const f = t.fields;

  const contacts = [
    ...business.phones.map((p) => ({ Icon: Phone, label: t.phone, value: p.display, href: p.href })),
    { Icon: Mail, label: t.email, value: business.email, href: `mailto:${business.email}` },
    {
      Icon: MapPin,
      label: t.address,
      value: `${business.address.street}\n${business.address.postalCode} ${business.address.city}, France`,
      href: business.mapsUrl,
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden bg-gradient-to-b from-cream via-brand-50 to-cream pb-40 pt-24 sm:pt-32">
      <div aria-hidden className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-40 h-80 w-80 rounded-full bg-brand-300/30 blur-3xl" />

      <div className="container-page relative">
        <Reveal className="mx-auto mb-14 max-w-2xl text-center">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="section-title mt-5 !text-5xl md:!text-6xl">{t.title}</h2>
          <p className="mt-5 text-lg text-ink-muted">{t.subtitle}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="grid overflow-hidden rounded-[2.5rem] bg-white shadow-lift ring-1 ring-brand-100/70 lg:grid-cols-[0.85fr_1.15fr]">
            {/* ── Info panel ── */}
            <div className="relative isolate overflow-hidden bg-ink p-8 text-cream sm:p-10 lg:p-12">
              <Image src={HERO_BUFFET} alt="" fill sizes="(min-width: 1024px) 40vw, 100vw" className="-z-20 object-cover opacity-25" />
              <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ink via-ink/90 to-brand-900/80" />
              <div aria-hidden className="absolute -bottom-24 -right-24 -z-10 h-72 w-72 rounded-full border-[28px] border-brand-500/15" />
              <div aria-hidden className="absolute -bottom-10 -right-10 -z-10 h-40 w-40 rounded-full border-[14px] border-brand-400/20" />

              <h3 className="font-display text-3xl font-semibold leading-tight">{t.panelTitle}</h3>
              <p className="mt-3 max-w-sm leading-relaxed text-cream/65">{t.panelText}</p>

              <ul className="mt-9 space-y-2">
                {contacts.map(({ Icon, label, value, href }) => (
                  <li key={value}>
                    <a
                      href={href}
                      {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group -mx-3 flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-white/5"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-500/15 text-brand-300 ring-1 ring-brand-400/30 transition group-hover:bg-brand-500 group-hover:text-white">
                        <Icon size={18} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.15em] text-cream/45">{label}</span>
                        <span className="block whitespace-pre-line text-[15px] font-semibold text-cream [overflow-wrap:anywhere]">
                          {value}
                        </span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="mt-9 border-t border-white/10 pt-7">
                <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-cream/45">
                  {t.paymentTitle} · {t.paymentNote}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  {[
                    { icon: ICON_MONEY, label: t.cash },
                    { icon: ICON_CARD, label: t.transfer },
                  ].map((p) => (
                    <span key={p.label} className="flex items-center gap-3 rounded-full bg-white/10 py-1.5 pl-1.5 pr-4 text-sm font-semibold backdrop-blur">
                      <span className="grid h-9 w-9 place-items-center rounded-full bg-white p-1.5">
                        <Image src={p.icon} alt="" className="h-full w-full object-contain" />
                      </span>
                      {p.label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* ── Form ── */}
            <div className="p-7 sm:p-10 lg:p-12">
              <h3 className="mb-7 font-display text-2xl font-semibold">{t.formTitle}</h3>

              <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor={HONEYPOT_FIELD}>{t.honeypot}</label>
                  <input
                    type="text"
                    id={HONEYPOT_FIELD}
                    name={HONEYPOT_FIELD}
                    value={formData[HONEYPOT_FIELD]}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <fieldset>
                  <legend className={labelCls}>{t.eventTypeLabel}</legend>
                  <div className="flex flex-wrap gap-2">
                    {t.eventTypes.map((type) => {
                      const selected = formData.eventType === type;
                      return (
                        <button
                          key={type}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setFormData((prev) => ({ ...prev, eventType: selected ? "" : type }))}
                          className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                            selected
                              ? "scale-105 bg-brand-500 text-white shadow-soft"
                              : "bg-cream text-ink-soft hover:bg-brand-100 hover:text-brand-800"
                          }`}
                        >
                          {type}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="name" className={labelCls}>
                    {f.name} <span className="text-brand-500">*</span>
                  </label>
                  <div className="relative">
                    <User size={17} className={iconCls} />
                    <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange}
                      className={inputCls("name")} placeholder={f.namePh} autoComplete="name"
                      aria-invalid={!!fieldErrors.name} />
                  </div>
                  {fieldErrors.name && <FieldError msg={fieldErrors.name} />}
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="email" className={labelCls}>
                      {f.email} <span className="text-brand-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail size={17} className={iconCls} />
                      <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange}
                        className={inputCls("email")} placeholder={f.emailPh} autoComplete="email"
                        aria-invalid={!!fieldErrors.email} />
                    </div>
                    {fieldErrors.email && <FieldError msg={fieldErrors.email} />}
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelCls}>{f.phone}</label>
                    <div className="relative">
                      <Phone size={17} className={iconCls} />
                      <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange}
                        className={inputCls("phone")} placeholder={f.phonePh} autoComplete="tel"
                        aria-invalid={!!fieldErrors.phone} />
                    </div>
                    {fieldErrors.phone && <FieldError msg={fieldErrors.phone} />}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="eventDate" className={labelCls}>{f.eventDate}</label>
                    <div className="relative">
                      <CalendarDays size={17} className={iconCls} />
                      <input type="date" id="eventDate" name="eventDate" value={formData.eventDate} onChange={handleChange}
                        min={today} className={inputCls("eventDate")} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="guests" className={labelCls}>{f.guests}</label>
                    <div className="relative">
                      <Users size={17} className={iconCls} />
                      <input type="number" id="guests" name="guests" min={1} max={2000} value={formData.guests}
                        onChange={handleChange} className={inputCls("guests")} placeholder={f.guestsPh} />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className={labelCls}>
                    {f.message} <span className="text-brand-500">*</span>
                  </label>
                  <div className="relative">
                    <MessageSquareText size={17} className="pointer-events-none absolute left-4 top-4 text-brand-500" />
                    <textarea id="message" name="message" required rows={5} value={formData.message} onChange={handleChange}
                      className={`${inputCls("message")} resize-none`} placeholder={f.messagePh} maxLength={1000}
                      aria-invalid={!!fieldErrors.message} />
                  </div>
                  <div className="mt-1 flex justify-between">
                    {fieldErrors.message ? <FieldError msg={fieldErrors.message} /> : <span />}
                    <span className="text-xs text-ink-muted/60">{formData.message.length}/1000</span>
                  </div>
                </div>

                {isRateLimited && (
                  <div className="flex items-center gap-3 rounded-2xl border border-brand-200 bg-brand-50 p-4 text-sm font-medium text-brand-800">
                    <Clock size={18} className="shrink-0 text-brand-500" />
                    <span>
                      {t.rateLimited}{" "}
                      <span className="font-black tabular-nums">{formatCountdown(cooldownRemaining)}</span>
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "loading" || isSubmitted || isRateLimited}
                  className="btn-primary group w-full !py-4 text-base disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-ink-muted/40 disabled:shadow-none"
                >
                  {status === "loading" ? (
                    <><Loader2 size={18} className="animate-spin" /> {t.sending}</>
                  ) : isSubmitted ? (
                    <><CheckCircle size={18} /> {t.sent}</>
                  ) : isRateLimited ? (
                    <><Clock size={18} /> {formatCountdown(cooldownRemaining)}</>
                  ) : (
                    <><Send size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /> {t.submit}</>
                  )}
                </button>

                <div aria-live="polite">
                  {isSubmitted && (
                    <div className="flex items-start gap-3 rounded-2xl border border-sage/30 bg-sage/10 p-4 text-sm font-medium text-ink">
                      <CheckCircle size={18} className="mt-0.5 shrink-0 text-sage" />
                      {t.success}
                    </div>
                  )}
                  {status === "error" && errorMessage && (
                    <div className="flex items-start gap-3 rounded-2xl border border-berry/30 bg-berry/5 p-4 text-sm font-medium text-berry">
                      <AlertCircle size={18} className="mt-0.5 shrink-0" />
                      {errorMessage}
                    </div>
                  )}
                </div>

                <p className="flex items-center justify-center gap-1.5 text-center text-xs text-ink-muted/70">
                  <ShieldCheck size={14} className="text-sage" />
                  {t.privacy}
                </p>
              </form>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FieldError({ msg }: { msg: string }) {
  return (
    <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-berry">
      <AlertCircle size={12} /> {msg}
    </p>
  );
}
