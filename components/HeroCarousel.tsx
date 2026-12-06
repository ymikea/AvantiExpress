"use client";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { destinations } from "@/lib/content";

export default function HeroCarousel() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = destinations.length;

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 4000);
    return () => clearInterval(t);
  }, [paused, n]);

  return (
    <div
      className="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-deep/20"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Destinations"
    >
      <div className="flex transition-transform duration-700 ease-out" style={{ transform: `translateX(-${i * 100}%)` }}>
        {destinations.map((d) => (
          <figure key={d.name} className="relative m-0 aspect-[4/5] w-full flex-none sm:aspect-[5/4]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={d.src} alt={d.name} className="size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
            <figcaption className="absolute bottom-6 left-6 text-white">
              <span className="block text-xs font-semibold uppercase tracking-widest text-orange-200">Send to</span>
              <span className="font-serif text-3xl font-semibold">{d.name}</span>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="absolute bottom-6 right-6 flex items-center gap-2">
        <button aria-label="Previous destination" onClick={() => setI((i - 1 + n) % n)} className="grid size-9 place-items-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/40"><ChevronLeft className="size-5" /></button>
        <button aria-label="Next destination" onClick={() => setI((i + 1) % n)} className="grid size-9 place-items-center rounded-full bg-white/20 text-white backdrop-blur transition hover:bg-white/40"><ChevronRight className="size-5" /></button>
      </div>
      <div className="absolute left-1/2 top-4 flex -translate-x-1/2 gap-1.5">
        {destinations.map((d, k) => (
          <button key={d.name} aria-label={`Show ${d.name}`} onClick={() => setI(k)} className={`h-1.5 rounded-full transition-all ${k === i ? "w-8 bg-white" : "w-3 bg-white/50"}`} />
        ))}
      </div>
    </div>
  );
}
