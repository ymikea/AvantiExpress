import { partners } from "@/lib/content";

function Badge({ name, i }: { name: string; i: number }) {
  const shapes = [
    <circle key="a" cx="12" cy="12" r="9" />,
    <rect key="b" x="4" y="4" width="16" height="16" rx="4" />,
    <path key="c" d="M12 3l9 16H3z" />,
    <path key="d" d="M12 2l9 10-9 10-9-10z" />,
  ];
  return (
    <div className="flex items-center gap-3 px-8 text-slate-400 grayscale transition hover:text-deep">
      <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
        {shapes[i % shapes.length]}
      </svg>
      <span className="whitespace-nowrap text-xl font-extrabold tracking-tight">{name}</span>
    </div>
  );
}

export default function Partners() {
  return (
    <section className="bg-white py-20">
      <h2 className="text-center font-serif text-3xl font-semibold text-slate-900 sm:text-4xl">Our partners</h2>
      <p className="mx-auto mt-3 max-w-xl px-6 text-center text-slate-600">Banks, mobile wallets and payout networks that help money reach its destination.</p>
      <div className="marquee mt-10 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div className="marquee-track flex w-max py-2">
          {[...partners, ...partners].map((p, i) => <Badge key={i} name={p} i={i % partners.length} />)}
        </div>
      </div>
    </section>
  );
}
