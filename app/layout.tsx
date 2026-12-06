import type { Metadata } from "next";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource-variable/fraunces";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: { default: `${site.name} · Money transfer`, template: `%s · ${site.name}` },
  description: "Fast, transparent and secure money transfer to destinations across the world.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased leading-relaxed">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
