"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/content";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className={`flex items-center gap-2.5 text-lg font-extrabold ${light ? "text-white" : ""}`}>
      <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-teal to-sun text-white">A</span>
      {site.name}
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 border-b border-black/5 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3.5">
        <Brand />
        <nav className="hidden items-center gap-7 font-medium md:flex">
          {nav.map((n) => (
            <a key={n.href} href={n.href} className="transition hover:text-teal">{n.label}</a>
          ))}
          <a href="#services" className="rounded-full bg-ink px-5 py-2 font-bold text-white transition hover:-translate-y-0.5 hover:shadow-lg">
            Send money
          </a>
        </nav>
        <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 border-t border-black/5 bg-paper px-6 py-5 md:hidden">
          {nav.map((n) => (
            <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="font-medium">{n.label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
