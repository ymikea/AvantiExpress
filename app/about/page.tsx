import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import Partners from "@/components/Partners";
import Icon from "@/components/Icon";
import { aboutImg, storyImg, stats, timeline, promise, values, site } from "@/lib/content";

export const metadata: Metadata = { title: "About Us" };

const wrap = "mx-auto max-w-6xl px-6";
const h2 = "font-serif text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl";

export default function About() {
  return (
    <>
      <PageHeader title="About Us" subtitle="Reliable, compliant international money transfers for families and businesses." />

      <section className="bg-white py-20">
        <div className={`${wrap} grid items-center gap-14 md:grid-cols-2`}>
          <div>
            <h2 className={h2}>About {site.name}</h2>
            <p className="mt-4 text-slate-600">{site.name} is an international remittance company. We send money from the United States to Ethiopia, Eritrea, Dubai, Uganda and South Sudan, helping customers support the people who matter most.</p>
            <p className="mt-3 text-slate-600">We support both family remittances and commercial payments, and we operate in line with the licensing, anti-money-laundering and customer-verification rules that apply to our business.</p>
            <Link href="/services" className="mt-6 inline-block font-extrabold text-teal hover:underline">Explore our services &raquo;</Link>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={aboutImg} alt="Our community" loading="lazy" className="rounded-[2rem] shadow-xl" />
        </div>
        <div className={`${wrap} mt-16`}>
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-slate-200 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="bg-slate-50 p-8 text-center">
                <dt className="order-2 mt-1 text-sm font-semibold text-slate-600">{s.label}</dt>
                <dd className="font-serif text-4xl font-semibold text-teal">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className={`${wrap} grid items-start gap-14 lg:grid-cols-[1fr_1.2fr]`}>
          <div>
            <h2 className={h2}>Our story &amp; growth</h2>
            <p className="mt-4 text-slate-600">What began as a way to connect one community with home has grown into a network that spans cash, bank and mobile payouts.</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={storyImg} alt="Our journey" loading="lazy" className="mt-8 rounded-[2rem] shadow-lg" />
          </div>
          <ol className="relative space-y-8 border-l-2 border-teal/30 pl-8">
            {timeline.map((t) => (
              <li key={t.title} className="relative">
                <span className="absolute -left-[2.6rem] top-1 size-4 rounded-full border-4 border-slate-50 bg-teal" />
                <span className="text-sm font-bold uppercase tracking-wider text-sun">{t.year}</span>
                <h3 className="text-xl font-bold text-slate-900">{t.title}</h3>
                <p className="mt-1 text-slate-600">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-deep py-20 text-white">
        <div className={wrap}>
          <h2 className="text-center font-serif text-3xl font-semibold sm:text-4xl">Our brand promise</h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-slate-300">Four commitments behind every transfer.</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {promise.map((p) => (
              <div key={p.title} className="rounded-3xl border border-white/10 bg-white/5 p-7">
                <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-sun/20 text-orange-200"><Icon name={p.icon} /></span>
                <h3 className="text-lg font-bold">{p.title}</h3>
                <p className="mt-1 text-slate-300">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={wrap}>
          <h2 className={`${h2} text-center`}>Our core values</h2>
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            {values.map((v) => (
              <article key={v.title} className="flex-[1_1_280px] max-w-sm rounded-3xl border border-slate-100 bg-white p-8 shadow-[0_10px_40px_-12px_rgba(15,23,42,0.15)]">
                <span className="mb-4 grid size-14 place-items-center rounded-2xl bg-teal/10 text-teal"><Icon name={v.icon} /></span>
                <h3 className="text-xl font-bold text-slate-900">{v.title}</h3>
                <p className="mt-1 text-slate-600">{v.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
      <Partners />
    </>
  );
}
