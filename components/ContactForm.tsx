"use client";
import { useState } from "react";
import { site } from "@/lib/content";

const field = "w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-slate-900 outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/30";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="space-y-4"
      onSubmit={(e) => {
        e.preventDefault();
        const f = new FormData(e.currentTarget);
        const body = `${f.get("message")}\n\nFrom: ${f.get("name")} (${f.get("email")})`;
        window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(String(f.get("subject") || "Enquiry"))}&body=${encodeURIComponent(body)}`;
        setSent(true);
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div><label htmlFor="name" className="mb-1 block font-semibold">Name</label><input id="name" name="name" required className={field} /></div>
        <div><label htmlFor="email" className="mb-1 block font-semibold">Email</label><input id="email" name="email" type="email" required className={field} /></div>
      </div>
      <div><label htmlFor="subject" className="mb-1 block font-semibold">Subject</label><input id="subject" name="subject" className={field} /></div>
      <div><label htmlFor="message" className="mb-1 block font-semibold">Message</label><textarea id="message" name="message" rows={5} required className={field} /></div>
      <button type="submit" className="rounded-full bg-teal px-8 py-3.5 font-bold text-white transition hover:-translate-y-0.5 hover:bg-deep hover:shadow-lg">Send message</button>
      {sent && <p role="status" className="text-sm text-slate-600">Opening your email app to send your message…</p>}
    </form>
  );
}
