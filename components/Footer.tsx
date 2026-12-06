import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Brand } from "@/components/Navbar";
import Newsletter from "@/components/Newsletter";
import Icon from "@/components/Icon";
import { site, nav } from "@/lib/content";

export default function Footer() {
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
  return (
    <>
      <footer className="bg-[#0F172A] text-slate-300">
        <div className="border-b border-white/10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-8">
            <div>
              <h3 className="text-xl font-bold text-white">Subscribe to our mailing list</h3>
              <p className="text-slate-400">Rates, news and updates, straight to your inbox.</p>
            </div>
            <Newsletter />
          </div>
        </div>
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Brand light />
            <p className="mt-3 text-sm leading-relaxed">{site.tagline}</p>
            <ul className="mt-4 flex gap-4 text-sm">
              {site.social.map((s) => (
                <li key={s.label}><a href={s.href} className="transition hover:text-white" aria-label={s.label}>{s.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-bold text-white">Explore</h4>
            <ul className="space-y-2">
              {nav.map((n) => <li key={n.href}><Link href={n.href} className="transition hover:text-white">{n.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-bold text-white">Contact</h4>
            <ul className="space-y-2.5">
              <li className="flex gap-2"><Icon name="pin" className="mt-0.5 size-4 flex-none text-sun" />{site.address}</li>
              <li className="flex gap-2"><Icon name="phone" className="mt-0.5 size-4 flex-none text-sun" /><a href={`tel:${site.phone}`} className="hover:text-white">{site.phone}</a></li>
              <li className="flex gap-2"><Icon name="mail" className="mt-0.5 size-4 flex-none text-sun" /><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-bold text-white">Business hours</h4>
            <ul className="space-y-2">
              {site.hours.map(([d, h]) => <li key={d} className="flex justify-between gap-4"><span>{d}</span><span className="text-white">{h}</span></li>)}
            </ul>
            <a href={mapHref} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 font-bold text-sun hover:underline">
              <Icon name="pin" className="size-4" /> Open in Maps
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 px-6 py-5 text-center text-sm text-slate-400">
          © {new Date().getFullYear()} {site.name}. All rights reserved.{site.licence && <> · {site.licence}</>}
        </div>
      </footer>
      <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-2xl bg-[#25D366] text-white shadow-xl transition hover:scale-105">
        <MessageCircle />
      </a>
    </>
  );
}
