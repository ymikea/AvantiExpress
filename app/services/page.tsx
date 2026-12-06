import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import Icon from "@/components/Icon";
import { services, steps } from "@/lib/content";

export const metadata: Metadata = { title: "Services" };

const wrap = "mx-auto max-w-6xl px-6";
const h2 = "font-serif text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl";

export default function Services() {
  return (
    <>
      <PageHeader title="Our Services" subtitle="Simple, secure ways to send, receive and exchange money." />

      <section className="bg-[#F8FAFC] py-20">
        <div className={`${wrap} grid gap-6 md:grid-cols-2`}>
          {services.map((s) => (
            <article key={s.title} className="rounded-3xl border border-slate-100 bg-white p-8 shadow-[0_10px_40px_-12px_rgba(15,23,42,0.15)]">
              <span className="mb-4 grid size-14 place-items-center rounded-2xl bg-teal/10 text-teal"><Icon name={s.icon} /></span>
              <h2 className="text-2xl font-bold text-slate-900">{s.title}</h2>
              <p className="mt-2 text-slate-600">{s.long}</p>
              <ul className="mt-4 space-y-2">
                {s.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-slate-700"><Icon name="check" className="mt-1 size-4 flex-none text-teal" />{f}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className={wrap}>
          <h2 className={`${h2} text-center`}>How it works</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-3xl bg-slate-50 p-8">
                <span className="grid size-10 place-items-center rounded-full bg-teal font-bold text-white">{i + 1}</span>
                <h3 className="mt-4 text-xl font-bold text-slate-900">{s.title}</h3>
                <p className="mt-1 text-slate-600">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
