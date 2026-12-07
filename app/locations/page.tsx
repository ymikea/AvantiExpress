import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import CtaBanner from "@/components/CtaBanner";
import Icon from "@/components/Icon";
import { locations, site } from "@/lib/content";

export const metadata: Metadata = { title: "Locations" };

const wrap = "mx-auto max-w-6xl px-6";
const h2 = "font-serif text-3xl font-semibold leading-tight text-slate-900 sm:text-4xl";

export default function Locations() {
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address)}`;
  return (
    <>
      <PageHeader title="Locations" subtitle="Find where to send and collect with Avanti Express." />

      <section className="bg-white py-20">
        <div className={`${wrap} grid items-stretch gap-8 lg:grid-cols-2`}>
          <div className="rounded-3xl border border-slate-100 bg-slate-50 p-8">
            <h2 className={h2}>Visit our office</h2>
            <ul className="mt-6 space-y-4 text-slate-700">
              <li className="flex gap-3"><Icon name="pin" className="mt-1 size-5 flex-none text-teal" />{site.address}</li>
              <li className="flex gap-3"><Icon name="phone" className="mt-1 size-5 flex-none text-teal" /><a href={`tel:${site.phone}`} className="hover:text-teal">{site.phone}</a></li>
              <li className="flex gap-3"><Icon name="mail" className="mt-1 size-5 flex-none text-teal" /><a href={`mailto:${site.email}`} className="hover:text-teal">{site.email}</a></li>
              <li className="flex gap-3"><Icon name="clock" className="mt-1 size-5 flex-none text-teal" />
                <span>{site.hours.map(([d, h]) => <span key={d} className="block">{d}: {h}</span>)}</span></li>
            </ul>
          </div>
          <a href={mapHref} target="_blank" rel="noopener noreferrer" className="grid min-h-64 place-items-center rounded-3xl bg-[repeating-linear-gradient(45deg,#0b2447_0_14px,#10305d_14px_28px)] p-8 text-center text-white transition hover:brightness-110">
            <span><Icon name="pin" className="mx-auto size-10 text-sun" /><span className="mt-2 block text-xl font-bold">View on map</span><span className="text-slate-300">Open in Maps →</span></span>
          </a>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-20">
        <div className={wrap}>
          <h2 className={`${h2} text-center`}>Where you can send</h2>
          <div className="mt-10 flex flex-wrap justify-center gap-6">
            {locations.map((l) => (
              <article key={l.city} className="flex-[1_1_240px] max-w-xs rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_10px_40px_-12px_rgba(15,23,42,0.15)]">
                <span className="text-sm font-bold uppercase tracking-wider text-sun">{l.region}</span>
                <h3 className="mt-1 text-2xl font-bold text-slate-900">{l.city}</h3>
                <p className="mt-2 text-slate-600">{l.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
