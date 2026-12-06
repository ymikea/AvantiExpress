import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Icon from "@/components/Icon";
import { services } from "@/lib/content";

export default function ServicesGrid() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {services.map((s) => (
        <Link key={s.title} href="/services" className="group flex-[1_1_300px] max-w-sm rounded-3xl bg-deep p-8 text-white shadow-lg transition hover:-translate-y-1.5 hover:bg-teal">
          <span className="mb-4 grid size-12 place-items-center rounded-2xl bg-white/10 text-orange-200"><Icon name={s.icon} /></span>
          <h3 className="text-2xl font-bold">{s.title}</h3>
          <p className="mt-1 text-slate-300 group-hover:text-white/90">{s.text}</p>
          <span className="mt-4 inline-flex items-center gap-1 font-bold text-orange-200">Learn more <ArrowRight className="size-4 transition group-hover:translate-x-1" /></span>
        </Link>
      ))}
    </div>
  );
}
