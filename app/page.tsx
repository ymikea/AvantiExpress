import { ArrowRight, MessageCircle } from "lucide-react";
import Navbar, { Brand } from "@/components/Navbar";
import Newsletter from "@/components/Newsletter";
import Icon from "@/components/Icon";
import { site, destinations, why, advantages, services, aboutImg, partners } from "@/lib/content";

const wrap = "mx-auto max-w-6xl px-6";
const h2 = "font-serif text-3xl font-semibold leading-tight sm:text-4xl";
const pill = "inline-block rounded-full bg-mist px-3.5 py-1.5 text-sm font-bold text-teal";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section
          id="home"
          className="bg-[radial-gradient(900px_500px_at_85%_0,#ff7a4533,transparent),radial-gradient(700px_500px_at_0_100%,#0f766e33,transparent)]"
        >
          <div className={`${wrap} py-16 sm:py-20`}>
            <div className="max-w-2xl">
              <span className={pill}>Trusted money transfer</span>
              <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.05] sm:text-7xl">
                Quicker &amp; <em className="text-teal">reliable</em> money transfer
              </h1>
              <p className="mt-5 max-w-lg text-xl text-muted">Fast and reliable remittance to locations across the world.</p>
              <div className="mt-7 flex flex-wrap gap-3.5">
                <a href="#services" className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:shadow-xl">
                  Learn more <ArrowRight className="size-4" />
                </a>
                <a href="#contact" className="rounded-full border-2 border-ink px-7 py-3 font-bold transition hover:bg-ink hover:text-white">Talk to us</a>
              </div>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
              {destinations.map((d) => (
                <figure key={d.name} className="group relative m-0 aspect-[3/4] overflow-hidden rounded-3xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={d.src} alt={d.name} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
                  <figcaption className="absolute bottom-3 left-3 rounded-full bg-white/85 px-3.5 py-1 text-sm font-bold backdrop-blur">{d.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className={`${wrap} py-20`}>
          <h2 className={`${h2} text-center`}>Why us?</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {why.map((w) => (
              <article key={w.title} className="rounded-3xl bg-white p-8 text-center shadow-[0_4px_24px_#0e1a2b0d]">
                <div className="mx-auto mb-3 grid size-14 place-items-center rounded-full bg-mist text-teal"><Icon name={w.icon} /></div>
                <h3 className="text-xl font-bold">{w.title}</h3>
                <p className="text-muted">{w.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-mist">
          <div className={`${wrap} py-20`}>
            <h2 className={`${h2} text-center`}>Advantages</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {advantages.map((a) => (
                <div key={a.title} className="flex items-start gap-3.5 rounded-3xl bg-white p-5">
                  <span className="grid size-12 flex-none place-items-center rounded-full bg-amber-100 text-amber-700"><Icon name={a.icon} /></span>
                  <div><h3 className="font-bold">{a.title}</h3><p className="text-muted">{a.text}</p></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="services" className={`${wrap} py-20`}>
          <h2 className={`${h2} text-center`}>Our services</h2>
          <p className="mx-auto mt-3 max-w-xl text-center italic text-muted">A reliable and convenient way of sending money to your beneficiaries.</p>
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            {services.map((s) => (
              <a key={s.title} href="#locations" className="group max-w-sm flex-[1_1_300px] rounded-3xl bg-deep p-8 text-white transition hover:-translate-y-1.5 hover:bg-teal">
                <h3 className="text-2xl font-bold text-orange-200">{s.title}</h3>
                <p className="mt-1 text-teal-50/80">{s.text}</p>
                <span className="mt-3 inline-flex items-center gap-1 font-bold">Learn more <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
              </a>
            ))}
          </div>
          <p className="mt-10 text-center"><a href="#locations" className="font-extrabold text-teal">To transact you can locate us here &raquo;</a></p>
        </section>

        <section id="about" className={`${wrap} grid items-center gap-14 py-20 md:grid-cols-2`}>
          <div>
            <span className={pill}>Who are we?</span>
            <h2 className={`${h2} mt-4`}>A remittance company built for your family and business needs.</h2>
            <p className="mt-4 text-muted">Placeholder: describe Avanti Express here. Who you serve, where you operate and how your branches and partners deliver fast, dependable transfers.</p>
            <a href="#contact" className="mt-6 inline-block rounded-full bg-ink px-7 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:shadow-xl">Know more about us</a>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={aboutImg} alt="Community" loading="lazy" className="rounded-3xl" />
        </section>

        <section id="contact" className={wrap}>
          <div className="flex flex-wrap items-center justify-between gap-6 rounded-[28px] bg-gradient-to-r from-deep to-teal p-10 text-white sm:p-12">
            <h2 className={`${h2} max-w-xl`}>We&apos;re here to help! Get in touch with us today!</h2>
            <a href={`mailto:${site.email}`} className="rounded-full bg-white px-7 py-3.5 font-bold text-deep transition hover:-translate-y-0.5">Get in touch</a>
          </div>
        </section>

        <section className={`${wrap} py-20`}>
          <h2 className={`${h2} text-center`}>Our partners</h2>
          <p className="mt-3 text-center text-muted">Placeholder slots: add only partners you actually work with.</p>
          <div className="mt-8 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            {partners.map((p) => (
              <span key={p} className="rounded-2xl border border-dashed border-ink/20 p-5 text-center font-bold text-muted">{p}</span>
            ))}
          </div>
        </section>
      </main>

      <footer id="locations" className="bg-deep pt-14 text-teal-100/80">
        <div className={`${wrap} grid gap-10 md:grid-cols-[2fr_1.5fr_1.5fr]`}>
          <div>
            <Brand light />
            <p className="mt-2">{site.tagline}</p>
            <Newsletter />
          </div>
          <div className="space-y-1.5">
            <h4 className="font-bold text-white">Contact</h4>
            <a className="block" href={`mailto:${site.email}`}>{site.email}</a>
            <a className="block" href={`tel:${site.phone}`}>{site.phone}</a>
            <span className="block">{site.address}</span>
            <h4 className="pt-3 font-bold text-white">Hours</h4>
            {site.hours.map(([d, h]) => <span key={d} className="block">{d}: {h}</span>)}
          </div>
          <div>
            <h4 className="mb-2 font-bold text-white">Find us</h4>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`}
              target="_blank" rel="noopener noreferrer"
              className="grid min-h-36 place-items-center rounded-3xl bg-[repeating-linear-gradient(45deg,#ffffff0d_0_12px,#ffffff1a_12px_24px)] text-center text-white"
            >
              <span>Map placeholder<br /><b>Open in Maps →</b></span>
            </a>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 p-5 text-center text-sm">© 2026 {site.name} · Placeholder: add licence / registration details here.</p>
      </footer>

      <a href={`https://wa.me/${site.whatsapp}`} aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-2xl bg-[#25D366] text-white shadow-xl transition hover:scale-105">
        <MessageCircle />
      </a>
    </>
  );
}
