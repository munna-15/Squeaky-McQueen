import type { ReactNode } from "react";
import { FaEnvelope, FaFacebook, FaInstagram, FaLocationDot, FaPhone, FaTiktok } from "react-icons/fa6";
import { site } from "@/config/site.config";
import { Button, Logo } from "./ui";

const icons = { instagram: FaInstagram, facebook: FaFacebook, tiktok: FaTiktok };
const link = "text-white/70 transition hover:text-[#ead9a8]";
const Column = ({ title, children }: { title: string; children: ReactNode }) => (
  <div>
    <h2 className="!text-sm uppercase tracking-[.25em] text-[#ead9a8]">{title}</h2>
    <ul className="mt-5 space-y-3">{children}</ul>
  </div>
);

export function Footer() {
  return (
    <footer className="border-t-2 border-[#d9c489]/60 bg-overlay pb-28 pt-16 text-center text-white sm:pb-8 sm:text-left">
      <div className="wrap">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_.8fr_1fr_1.2fr]">
          <div className="flex flex-col items-center sm:items-start">
            <Logo />
            <p className="mt-5 max-w-xs leading-relaxed text-white/70">{site.footer.tagline} Serving Worcester and across Worcestershire.</p>
            <ul className="mt-6 flex gap-3">
              {site.social.map((s) => { const Icon = icons[s.icon]; return <li key={s.icon}><a href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer" className="grid size-11 place-items-center rounded-full border border-[#d9c489]/40 text-[#ead9a8] transition hover:bg-accent hover:text-white"><Icon aria-hidden className="size-5" /></a></li>; })}
            </ul>
          </div>
          <nav aria-label="Footer">
            <Column title={site.footer.linksTitle}>{site.nav.map((n) => <li key={n.href}><a className={link} href={n.href}>{n.label}</a></li>)}</Column>
          </nav>
          <Column title={site.footer.servicesTitle}>{site.services.items.map((s) => <li key={s.title}><a className={link} href="#services">{s.title}</a></li>)}</Column>
          <Column title={site.footer.contactTitle}>
            {[
              { Icon: FaPhone, text: site.phone, href: `tel:${site.phone.replace(/\s/g, "")}` },
              { Icon: FaEnvelope, text: site.email, href: `mailto:${site.email}` },
              { Icon: FaLocationDot, text: `${site.city}, UK` },
            ].map(({ Icon, text, href }) => (
              <li key={text} className="flex items-center justify-center gap-3 sm:justify-start"><Icon aria-hidden className="shrink-0 text-[#d9c489]" />{href ? <a className={`${link} break-all`} href={href}>{text}</a> : <span className="text-white/70">{text}</span>}</li>
            ))}
            <li className="pt-3"><Button href={site.cta.href} variant="accent">Get a Free Quote</Button></li>
          </Column>
        </div>
        <p className="mt-14 border-t border-white/10 pt-6 text-center text-sm text-white/50">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
