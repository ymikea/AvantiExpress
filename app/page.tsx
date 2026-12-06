import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import HeroCarousel from "@/components/HeroCarousel";
import ServicesGrid from "@/components/ServicesGrid";
import CtaBanner from "@/components/CtaBanner";
import Partners from "@/components/Partners";
import Icon from "@/components/Icon";
import { why, advantages, aboutImg, site } from "@/lib/content";

const wrap = "mx-auto max-w-6xl px-6";
const h2 = "font-serif text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl";
const pill = "inline-block rounded-full bg-teal/10 px-3.5 py-1.5 text-sm font-bold text-teal";

function AdvCard({ a, align }: { a: (typeof advantages)[number]; align: "left" | "right" }) {
  return (
    <div className={`flex items-start gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm ${align === "right" ? "lg:flex-row-reverse lg:text-right" : ""}`}>
      <span className="grid size-12 flex-none place-items-center rounded-2xl bg-amber-100 text-amber-700"><Icon name={a.icon} /></span>
      <div><h3 className="font-bold text-slate-900">{a.title}</h3><p className="text-slate-600">{a.text}</p></div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="bg-[radial-gradient(900px_500px_at_85%_0,#ff7a4526,transparent),radial-gradient(700px_500px_at_0_100%,#0f766e26,transparent)]">
        <div className={`${wrap} grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2`}>
          <div>
            <span className={pill}>Trusted money transfer</span>
            <h1 className="mt-4 font-serif text-5xl font-semibold leading-[1.05] text-slate-900 sm:text-6xl">
              Quicker &amp; <em className="text-teal">reliable</em> money transfer
            </h1>
            <p className="mt-5 max-w-lg text-xl text-slate-600">Send money to family and partners abroad with clear fees and fast delivery.</p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link href="/services" className="inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-deep hover:shadow-xl">
                Learn more <ArrowRight className="size-4" />
              </Link>
              <Link href="/contact" className="rounded-full border-2 border-slate-900 px-7 py-3 font-bold text-slate-900 transition hover:bg-slate-900 hover:text-white">Talk to us</Link>
            </div>
          </div>
          <HeroCarousel />
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={wrap}>
          <h2 className={`${h2} text-center`}>Why us?</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {why.map((w) => (
              <article key={w.title} className="rounded-3xl border border-slate-100 bg-white p-8 text-center shadow-[0_10px_40px_-12px_rgba(15,23,42,0.15)] transition hover:-translate-y-1">
                <div className="mx-auto mb-4 grid size-16 place-items-center rounded-2xl bg-teal/10 text-teal"><Icon name={w.icon} className="size-7" /></div>
                <h3 className="text-xl font-bold text-slate-900">{w.title}</h3>
                <p className="mt-2 text-slate-600">{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className={wrap}>
          <h2 className={`${h2} text-center`}>Advantages</h2>
          <div className="mt-12 grid items-center gap-6 lg:grid-cols-[1fr_auto_1fr]">
            <div className="space-y-6">
              <AdvCard a={advantages[0]} align="left" />
              <AdvCard a={advantages[1]} align="left" />
            </div>
            <div className="mx-auto grid size-52 place-items-center rounded-full bg-teal/10 p-4 lg:size-60" aria-hidden>
              <div className="grid size-full place-items-center rounded-full bg-teal/15 p-4">
                <div className="grid size-full place-items-center rounded-full bg-gradient-to-br from-teal to-deep text-center text-white shadow-xl">
                  <div><Globe className="mx-auto size-10" /><span className="mt-1 block px-4 text-sm font-extrabold leading-tight">{site.name}<br />Network</span></div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              <AdvCard a={advantages[2]} align="right" />
              <AdvCard a={advantages[3]} align="right" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className={wrap}>
          <h2 className={`${h2} text-center`}>Our services</h2>
          <p className="mx-auto mt-3 mb-10 max-w-xl text-center italic text-slate-600">A reliable and convenient way of sending money to your beneficiaries.</p>
          <ServicesGrid />
          <p className="mt-10 text-center"><Link href="/locations" className="font-extrabold text-teal hover:underline">To transact you can locate us here &raquo;</Link></p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={`${wrap} grid items-center gap-14 md:grid-cols-2`}>
          <div>
            <span className={pill}>Who are we?</span>
            <h2 className={`${h2} mt-4`}>Trusted by families, communities and businesses.</h2>
            <p className="mt-4 text-slate-600">Avanti Express helps families, diaspora communities and growing businesses move money across borders quickly and safely. With clear fees, fair exchange rates and a network of payout partners, we make sure your money arrives when it matters.</p>
            <Link href="/about" className="mt-7 inline-flex items-center gap-2 rounded-full bg-teal px-7 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-deep hover:shadow-xl">
              Know More About Us <ArrowRight className="size-4" />
            </Link>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={aboutImg} alt="Family receiving a transfer" loading="lazy" className="rounded-[2rem] shadow-xl" />
        </div>
      </section>

      <CtaBanner />
      <Partners />
    </>
  );
}
