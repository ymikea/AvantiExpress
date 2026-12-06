import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ContactForm from "@/components/ContactForm";
import Icon from "@/components/Icon";
import { site } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHeader title="Contact Us" subtitle="Questions about a transfer or our services? We're happy to help." />
      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="mb-6 font-serif text-3xl font-semibold text-slate-900">Send us a message</h2>
            <ContactForm />
          </div>
          <aside className="space-y-6 rounded-3xl bg-slate-50 p-8">
            <h2 className="font-serif text-2xl font-semibold text-slate-900">Get in touch</h2>
            <ul className="space-y-4 text-slate-700">
              <li className="flex gap-3"><Icon name="pin" className="mt-1 size-5 flex-none text-teal" />{site.address}</li>
              <li className="flex gap-3"><Icon name="phone" className="mt-1 size-5 flex-none text-teal" /><a href={`tel:${site.phone}`} className="hover:text-teal">{site.phone}</a></li>
              <li className="flex gap-3"><Icon name="mail" className="mt-1 size-5 flex-none text-teal" /><a href={`mailto:${site.email}`} className="hover:text-teal">{site.email}</a></li>
              <li className="flex gap-3"><Icon name="clock" className="mt-1 size-5 flex-none text-teal" />
                <span>{site.hours.map(([d, h]) => <span key={d} className="block">{d}: {h}</span>)}</span></li>
            </ul>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 font-bold text-white transition hover:brightness-95">
              <MessageCircle className="size-5" /> Chat on WhatsApp
            </a>
          </aside>
        </div>
      </section>
    </>
  );
}
