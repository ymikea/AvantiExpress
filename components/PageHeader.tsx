import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="bg-gradient-to-br from-deep via-deep to-teal/80 py-16 text-white sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1 text-sm text-slate-300">
          <Link href="/" className="hover:text-white">Home</Link>
          <ChevronRight className="size-4" />
          <span className="text-white">{title}</span>
        </nav>
        <h1 className="font-serif text-4xl font-semibold sm:text-6xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-300">{subtitle}</p>
      </div>
    </section>
  );
}
