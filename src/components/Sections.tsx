import type { ReactNode } from "react";
import { FaFacebook, FaInstagram, FaTiktok } from "react-icons/fa6";
import { FiCheck } from "react-icons/fi";
import { MdPinDrop, MdVerified } from "react-icons/md";
import { PiBuildings, PiHouseLine } from "react-icons/pi";
import { FaCheck, FaClock, FaEnvelope, FaLocationDot, FaPhone, FaShield } from "react-icons/fa6";
import { site, type SectionId } from "@/config/site.config";
import { Button, Logo, Photo, Reveal } from "./ui";
import { ContactForm } from "./ContactForm";

const Wave = ({ className, base }: { className: string; base?: boolean }) => (
  <svg aria-hidden viewBox="0 0 1440 120" preserveAspectRatio="none" className={`pointer-events-none absolute inset-x-0 block w-full ${className}`}>
    <path fill="currentColor" d="M0 0C300 0 520 30 820 80S1200 120 1440 120H0Z" />
    {base && <path fill="currentColor" d="M0 112H1440V120H0Z" />}
  </svg>
);
const Title = ({ children }: { children: ReactNode }) => <h2 className="mb-10 text-center">{children}</h2>;
const card = "shadow-soft rounded-2xl bg-bg text-ink";
const icons = { instagram: FaInstagram, facebook: FaFacebook, tiktok: FaTiktok };

function Hero() {
  const h = site.hero;
  return (
    <section className="relative isolate flex flex-col bg-overlay text-white sm:min-h-[max(40rem,100svh)]">
      <Photo
        {...h.image}
        priority
        className="h-[46svh] min-h-72 w-full [&_img]:object-[78%_center] sm:!absolute sm:inset-0 sm:-z-20 sm:h-full sm:[&_img]:object-center"
      />
      <div
        aria-hidden
        className="relative -mt-32 h-32 bg-linear-to-b from-transparent to-overlay sm:hidden"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 hidden bg-linear-to-r from-overlay/95 via-overlay/60 via-45% to-transparent sm:block"
      />
      <div className="wrap relative -mt-16 flex grow flex-col items-center justify-center pb-12 text-center sm:mt-0 sm:items-start sm:pb-10 sm:pt-32 sm:text-left">
        <p className="mb-6 rounded-full border border-[#d9c489]/60 px-4 py-1.5 text-xs uppercase tracking-[.18em] text-[#ead9a8] sm:text-sm">
          {h.eyebrow}
        </p>
        <h1 className="max-w-3xl !text-[clamp(2rem,min(5vw,8.5vh),4.5rem)] leading-[1.1]">
          <span className="block text-balance">{h.title}</span>
          <span className="mt-4 block text-[.5em] font-normal text-[#ead9a8]">
            {h.subtitle}
          </span>
        </h1>
        <p className="mt-6 max-w-lg text-base leading-relaxed text-white/85 sm:text-xl">
          {h.text}
        </p>
        <div className="mt-9 flex w-full max-w-sm flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row">
          <Button
            href={site.cta.href}
            variant="accent"
            arrow
            className="justify-between"
          >
            {site.cta.quote}
          </Button>
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/50 px-7 hover:bg-white/10"
          >
            Call or Text {site.phone}
          </a>
        </div>
      </div>
      <div className="border-t border-white/15 bg-overlay/70 backdrop-blur">
        <div className="wrap flex flex-col items-center justify-between gap-4 py-5 sm:flex-row">
          <ul className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {h.badges.map((b) => (
              <li key={b} className="whitespace-nowrap">
                <span aria-hidden className="mr-2 text-[#d9c489]">
                  ✓
                </span>
                {b}
              </li>
            ))}
          </ul>
          <ul className="flex gap-3">
            {site.social.map((s) => {
              const Icon = icons[s.icon];
              return (
                <li key={s.icon}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid size-10 place-items-center rounded-full border border-[#d9c489]/40 text-[#ead9a8] hover:bg-accent hover:text-white"
                  >
                    <Icon aria-hidden className="size-5" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className="flex min-h-14 items-center overflow-hidden bg-accent text-lg text-white md:text-2xl">
      <div className="ticker flex w-max">
        {[0, 1].map((copy) => <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 flex-wrap">{site.ticker.map((t) => <li key={t} className="px-4">{t} <span aria-hidden className="pl-6">✦</span></li>)}</ul>)}
      </div>
    </div>
  );
}

const featureIcons = { verified: MdVerified, check: FaCheck, pin: MdPinDrop, shield: FaShield };

const Leaf = ({ className }: { className: string }) => (
  <svg aria-hidden viewBox="0 0 100 150" className={`pointer-events-none absolute ${className}`}>
    <path fill="currentColor" d="M45 0C80 25 100 55 85 90C78 106 70 115 62 125C35 118 8 100 4 72C0 40 30 22 45 0Z" />
    <path fill="none" stroke="var(--primary)" strokeWidth="2.5" strokeLinecap="round" d="M45 14C52 60 60 100 70 147M50 52L24 38M53 72L80 46M56 90L22 74M61 108L80 88" />
  </svg>
);

/* A card whose top edge slopes while every corner stays rounded. */
const slant = "relative isolate px-7 pb-8 pt-12 before:absolute before:inset-x-0 before:top-2 before:-z-10 before:h-24 before:rounded-3xl before:bg-[#4a4b51] after:absolute after:inset-x-0 after:bottom-0 after:top-5 after:-z-10 after:rounded-3xl after:bg-[#4a4b51]";

function Features() {
  return (
    <section className="relative mx-2 overflow-hidden rounded-[2.5rem] bg-primary pt-20 text-white md:mx-5">
      <Leaf className="-top-8 left-[10%] w-24 -rotate-12 text-white/15 md:w-40" />
      <Leaf className="-top-10 right-[9%] w-16 rotate-45 text-white/15 md:w-28" />
      <div className="wrap relative">
        <p className="mb-4 text-center text-sm font-bold uppercase tracking-[.25em] text-white/80">Why choose Squeaky McQueen?</p>
        <h2 className="mx-auto mb-12 max-w-2xl text-balance text-center">Your Home Deserves Royal Care</h2>
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {site.features.map((f, i) => {
            const Icon = featureIcons[f.icon];
            return (
              <li key={f.title} className={`${slant} ${i < 2 ? "before:skew-y-[2.5deg]" : "before:-skew-y-[2.5deg]"}`}>
                <span className="grid size-16 place-items-center rounded-2xl bg-bg text-3xl text-accent"><Icon aria-hidden /></span>
                <h3 className="mb-3 mt-6 text-2xl">{f.title}</h3>
                <p className="leading-relaxed text-white/85">{f.text}</p>
              </li>
            );
          })}
        </ul>
        <ul className="mt-12 grid gap-y-8 sm:grid-cols-3">{site.stats.map(([n, l]) => <li key={l} className="border-l border-white/25 px-6"><p className="text-5xl">{n}</p><p className="mt-2 text-white/85">{l}</p></li>)}</ul>
      </div>
      <div className="relative mx-auto mt-16 w-fit rounded-t-[2.5rem] bg-bg px-7 pb-1 pt-4 before:absolute before:bottom-0 before:right-full before:size-9 before:bg-[radial-gradient(circle_at_0_0,transparent_2.2rem,var(--bg)_2.25rem)] after:absolute after:bottom-0 after:left-full after:size-9 after:bg-[radial-gradient(circle_at_100%_0,transparent_2.2rem,var(--bg)_2.25rem)]">
        <Button href={site.cta.href} variant="accent">Free Quote</Button>
      </div>
    </section>
  );
}

const solutionIcons = { home: PiHouseLine, building: PiBuildings };

function Solutions() {
  const s = site.solutions;
  return (
    <section id="services" className="overflow-hidden pb-24 pt-10">
      <div className="wrap text-center">
        <h2>{s.title}</h2>
        <hr className="mx-auto my-6 w-80 max-w-full border-line" />
        <p className="mx-auto max-w-4xl text-lg leading-loose text-muted">{s.text}</p>
      </div>
      <div className="mt-16 grid gap-10 px-4 lg:grid-cols-2 lg:gap-24 lg:px-0">
        {s.cards.map((c, i) => {
          const Icon = solutionIcons[c.icon];
          return (
            <article key={c.title} className={`group shadow-soft flex flex-col rounded-[2.5rem] p-7 transition-transform duration-500 motion-reduce:transition-none md:p-12 ${i % 2 ? "lg:rounded-r-none lg:pr-[5vw] lg:hover:-translate-x-4" : "lg:rounded-l-none lg:pl-[5vw] lg:hover:translate-x-4"}`}>
              <div className="flex items-start justify-between">
                <Icon aria-hidden className="size-28 text-accent transition-transform duration-500 group-hover:-translate-y-3" />
                <span aria-hidden className={`grid size-20 place-items-center rounded-full text-5xl text-white transition-all duration-700 motion-reduce:transition-none md:size-24 bg-primary group-hover:bg-accent ${i % 2 ? "group-hover:-translate-x-4" : "group-hover:translate-x-4"}`}>
                  <svg viewBox="0 0 48 48" fill="currentColor" className={`size-3/5 transition-transform duration-700 motion-reduce:transition-none group-hover:rotate-90`}>
                    <path d="M42 8V42H8V36C17 36 24 33 28 30L7 9L12 4L33 25C35 21 36 15 36 8Z" />
                  </svg>
                </span>
              </div>
              <h3 className="mt-12 text-3xl">{c.title}</h3>
              <hr className="my-4 w-48 border-t-2 border-accent" />
              <p className="text-lg leading-relaxed text-muted">{c.text}</p>
              <ul className="mb-10 mt-8 grow space-y-6">
                {c.points.map((p) => <li key={p} className="flex items-center gap-6 text-lg font-bold"><span className="grid size-12 shrink-0 place-items-center rounded-full bg-primary text-2xl text-white"><FiCheck aria-hidden /></span>{p}</li>)}
              </ul>
              <Button href={site.cta.href} variant="accent" className="self-center text-lg"><span aria-hidden>➤</span>{c.button}</Button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Intro() {
  const s = site.intro;
  return (
    <section className="relative bg-linear-to-b from-bg from-55% to-accent/60 pb-40 pt-24">
      <div className="wrap grid items-center gap-20 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-xl">
          <span aria-hidden className="blob absolute inset-0 translate-x-6 translate-y-8 rotate-12 bg-primary/70" />
          <span aria-hidden className="blob absolute inset-0 translate-x-3 translate-y-3 -rotate-6 bg-accent" />
          <Photo {...s.image} className="blob shadow-soft aspect-square" />
        </Reveal>
        <div className="max-w-xl">
          <h2 className="!text-3xl">{s.title}</h2>
          <p className="my-5 leading-relaxed text-muted">{s.text}</p>
          <Button href="#services">{s.button}</Button>
        </div>
      </div>
      <svg aria-hidden viewBox="0 0 1800 80" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-0.5 block h-14 w-full text-primary md:h-20">
        <path fill="currentColor" d={`M0 60${"c50 0 70-35 110-35s60 35 190 35".repeat(6)}V80H0Z`} />
      </svg>
    </section>
  );
}

function Standard() {
  const s = site.standard, [a, b] = s.images;
  return (
    <section id="about" className="bg-surface py-24 lg:py-32">
      <div className="wrap grid items-center gap-20 lg:grid-cols-2">
        <Reveal className="relative mx-auto w-full max-w-md pb-10">
          <span aria-hidden className="absolute -left-4 -top-4 bottom-20 right-10 rounded-t-full border border-accent" />
          <Photo {...a} className="shadow-soft aspect-[4/5] rounded-b-3xl rounded-t-full" />
          <Photo {...b} className="shadow-soft !absolute -right-2 bottom-0 aspect-[5/4] w-1/2 rounded-2xl border-8 border-surface sm:-right-10" />
        </Reveal>
        <div className="mx-auto max-w-xl text-center lg:text-left">
          <p className="text-sm font-bold uppercase tracking-[.3em] text-accent">{s.title}</p>
          <h2 className="mt-4 text-balance">{s.heading}</h2>
          <span aria-hidden className="mx-auto my-7 block h-px w-20 bg-accent lg:mx-0" />
          <p className="text-xl leading-loose text-muted">{s.paragraphs[0]}</p>
          <p className="mt-8 text-4xl italic text-accent" style={{ fontFamily: "Georgia, serif" }}>{site.founder}</p>
          <p className="mb-8 mt-1 text-sm uppercase tracking-[.2em] text-muted">Owner, {site.name}</p>
          <Button href={`tel:${site.phone.replace(/\s/g, "")}`}>Call {site.founder}</Button>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-24">
      <div className="wrap">
        <Title>{site.services.title}</Title>
        <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {site.services.items.map((s) => (
            <li key={s.title} className="shadow-soft flex flex-col rounded-[2.5rem] bg-linear-to-br from-overlay via-primary to-accent p-4 text-white">
              <Photo {...s.image} className="aspect-square rounded-[1.75rem] !bg-none !bg-surface [clip-path:polygon(0_0,100%_0,100%_100%,0_92%)]" />
              <h3 className="mt-6 px-3 text-2xl">{s.title}</h3>
              <p className="mb-6 mt-3 grow px-3 leading-relaxed text-white/85">{s.text}</p>
              <a href={site.cta.href} className="flex items-center justify-between rounded-full bg-white py-1.5 pl-6 pr-1.5 text-ink">Get a quote<span aria-hidden className="grid size-10 place-items-center rounded-full bg-accent text-white">→</span></a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Results() {
  const r = site.results, lift = ["lg:mt-48", "lg:mt-24", "lg:mt-0"];
  return (
    <section id="gallery" className="wrap grid items-center gap-12 py-24 lg:grid-cols-[1fr_2fr]">
      <div>
        <h2>{r.title}</h2>
        <p className="my-7 text-lg leading-loose">{r.text}</p>
        <Button href={site.cta.href} variant="accent" className="text-lg">{r.button}</Button>
      </div>
      <Reveal className="grid items-start gap-6 sm:grid-cols-3 lg:pb-12">
        {r.images.map((i, n) => <Photo key={i.src} {...i} className={`shadow-soft aspect-[7/10] rounded-2xl ${lift[n % 3]}`} />)}
      </Reveal>
    </section>
  );
}

function Process() {
  return (
    <section id="addons" className="bg-surface py-24"><div className="wrap">
      <Title>{site.process.title}</Title>
      <ul className="grid gap-6 md:grid-cols-3">
        {site.process.steps.map((s) => <li key={s.title} className={`${card} p-7 text-center`}><h3 className="text-xl">{s.title}</h3><p className="mt-3 text-3xl font-bold text-accent">{s.text}</p></li>)}
      </ul>
    </div></section>
  );
}

function Pricing() {
  return (
    <section id="offer" className="wrap py-24">
      <Title>{site.pricing.title}</Title>
      <p className="-mt-5 mb-12 text-center text-lg text-muted">{site.pricing.text}</p>
      <ul className="grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
        {site.pricing.plans.map((p) => <li key={p.name} className={`${card} flex flex-col items-center p-8 text-center ${p.popular ? "ring-2 ring-accent" : ""}`}>{p.popular && <span className="mb-3 rounded-full bg-accent px-4 py-1 text-sm text-white">Most Popular</span>}<h3 className="text-xl">{p.name}</h3><p className="my-4 text-5xl font-bold">{p.price}</p><p className="mb-7 grow text-muted">{p.text}</p><Button href={site.cta.href}>Get a Free Quote</Button></li>)}
      </ul>
    </section>
  );
}

function Testimonials() {
  const t = site.testimonials;
  if (!t.items.length) return null;
  return (
    <section className="wrap py-24">
      <Title>{t.title}</Title>
      <ul className="grid gap-8 md:grid-cols-3">{t.items.map((i) => <li key={i.name} className={`${card} p-8`}><blockquote>{i.quote}</blockquote><p className="mt-4 font-bold">{i.name}</p></li>)}</ul>
    </section>
  );
}

function Faq() {
  return (
    <section className="bg-surface py-24"><div className="wrap !max-w-4xl">
      <Title>{site.faq.title}</Title>
      {site.faq.items.map((f) => <details key={f.q} className={`${card} mb-4 px-6 py-5`}><summary className="cursor-pointer text-lg font-bold">{f.q}</summary><p className="mt-3 text-muted">{f.a}</p></details>)}
    </div></section>
  );
}

function Cta() {
  const c = site.finalCta;
  return (
    <section className="relative isolate flex min-h-[40rem] items-center text-center text-white lg:min-h-[58rem]">
      {/* dark layers stop 2px short of the edges so no hairline shows beside the waves */}
      <div className="absolute inset-x-0 inset-y-0.5 -z-10 [clip-path:inset(0)]">
        <Photo {...c.image} className="!fixed inset-0" />
        <div className="absolute inset-0 bg-overlay/75" />
      </div>
      <Wave base className="-top-0.5 h-16 rotate-180 -scale-x-100 text-surface md:h-32" />
      <div className="wrap !max-w-4xl py-32">
        <h2>{c.title}</h2>
        <p className="mx-auto my-6 max-w-3xl text-lg leading-relaxed">{c.text}</p>
        <Button href={site.cta.href} variant="accent" className="w-full max-w-md text-lg">{c.button}</Button>
      </div>
      <Wave base className="-bottom-0.5 h-16 text-bg md:h-32" />
    </section>
  );
}

function ServiceMap() {
  const m = site.map;
  return (
    <section className="bg-primary py-24 text-white">
      <div className="wrap grid items-center gap-12 lg:grid-cols-2">
        <div>
          <h2>{m.title}</h2>
          <span aria-hidden className="my-6 block h-1 w-24 rounded-full bg-accent" />
          <p className="max-w-xl text-lg leading-relaxed text-white/80">{m.text}</p>
          <ul className="mt-8 space-y-4">
            {site.areas.map((a) => <li key={a} className="flex items-center gap-4 text-lg"><span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-accent"><FaLocationDot /></span>{a}</li>)}
          </ul>
        </div>
        <iframe title={`Map of ${m.query}`} src={`https://www.google.com/maps?q=${encodeURIComponent(m.query)}&z=${m.zoom}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="shadow-soft block h-[30rem] w-full rounded-3xl border-0" />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="wrap grid grid-cols-1 gap-12 py-24 lg:grid-cols-2">
      <div>
        <h2>{site.contact.title}</h2>
        <span aria-hidden className="my-6 block h-1 w-24 rounded-full bg-accent" />
        <p className="max-w-xl text-lg leading-relaxed text-muted">{site.contact.intro}</p>
        <address className="mt-8 grid grid-cols-1 gap-4 not-italic">
          {[
            { Icon: FaPhone, label: site.contact.info.phone, value: site.phone, href: `tel:${site.phone.replace(/\D/g, "")}` },
            { Icon: FaEnvelope, label: site.contact.info.email, value: site.email, href: `mailto:${site.email}` },
            { Icon: FaClock, label: site.contact.info.hours, value: site.hours },
          ].map(({ Icon, label, value, href }) => (
            <div key={label} className="group flex items-center gap-5 rounded-2xl border border-line bg-bg p-5 shadow-[0_2px_16px] shadow-accent/25 transition hover:-translate-y-0.5 hover:border-accent">
              <span aria-hidden className="grid size-14 shrink-0 place-items-center rounded-full bg-primary text-xl text-white transition group-hover:bg-accent"><Icon /></span>
              <div className="min-w-0">
                <p className="text-sm text-muted">{label}</p>
                {href ? <a href={href} className="break-all text-base font-bold hover:underline sm:text-lg">{value}</a> : <p className="font-bold">{value}</p>}
              </div>
            </div>
          ))}
        </address>
      </div>
      <ContactForm />
    </section>
  );
}

export const sections: Record<SectionId, () => ReactNode> = { hero: Hero, ticker: Ticker, features: Features, solutions: Solutions, intro: Intro, standard: Standard, services: Services, results: Results, process: Process, pricing: Pricing, testimonials: Testimonials, faq: Faq, map: ServiceMap, cta: Cta, contact: Contact };
