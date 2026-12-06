import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="bg-gradient-to-r from-teal to-deep">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-14">
        <h2 className="max-w-2xl font-serif text-3xl font-semibold text-white sm:text-4xl">
          We&apos;re here to help! Get in touch with us today!
        </h2>
        <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-deep transition hover:-translate-y-0.5 hover:shadow-xl">
          Get in touch <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}
