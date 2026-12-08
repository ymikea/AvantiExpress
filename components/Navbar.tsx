"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/lib/content";

export function Brand({ light = false }: { light?: boolean }) {
  const [failed, setFailed] = useState(false);
  return (
    <Link href="/" aria-label={site.name} className={`flex items-center gap-2.5 text-lg font-extrabold ${light ? "text-white" : "text-slate-900"}`}>
      {failed ? (
        <>
          <span className="grid size-9 place-items-center rounded-xl bg-gradient-to-br from-teal to-sun text-white">A</span>
          {site.name}
        </>
      ) : (
        // Logo file lives at public/logo.jpg
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/logo.jpg" alt={site.name} onError={() => setFailed(true)} className="h-12 w-auto rounded-lg bg-black" />
      )}
    </Link>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);

  const link = (href: string) =>
    `transition hover:text-teal ${pathname === href ? "text-teal" : "text-slate-700"}`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-2.5">
        <Brand />
        <nav className="hidden items-center gap-8 font-semibold md:flex" aria-label="Main">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={link(n.href)} aria-current={pathname === n.href ? "page" : undefined}>{n.label}</Link>
          ))}
          <Link href="/contact" className="rounded-full bg-teal px-5 py-2.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-deep hover:shadow-lg">
            Get in Touch
          </Link>
        </nav>
        <button className="md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 border-t border-slate-200 bg-white px-6 py-5 md:hidden" aria-label="Mobile">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className={`font-semibold ${link(n.href)}`}>{n.label}</Link>
          ))}
          <Link href="/contact" className="rounded-full bg-teal px-5 py-3 text-center font-bold text-white">Get in Touch</Link>
        </nav>
      )}
    </header>
  );
}
