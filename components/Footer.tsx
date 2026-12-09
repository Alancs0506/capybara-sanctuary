"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUp, Leaf, Sparkles, Compass } from "lucide-react";

const FOOTER_LINKS = [
  { href: "/", label: "Home — Beranda Utama" },
  { href: "/spa", label: "Onsen Spa — Pemandian Yuzu" },
  { href: "/ensiklopedia", label: "Capypedia — Katalog & Kuis" },
  { href: "/game", label: "Zen Lounge — Mini-Game" },
] as const;

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative mt-20 border-t border-espresso/10 bg-[#F4EFE6]/85">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          {/* Brand & Philosophy Quote */}
          <div className="md:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-cream px-3.5 py-1 text-xs font-medium tracking-wider uppercase text-gold-deep">
              <Leaf className="h-3.5 w-3.5 text-matcha" />
              <span>Capybara Sanctuary · Est. 2026</span>
            </div>

            <blockquote className="font-serif text-2xl sm:text-3xl italic leading-snug text-espresso">
              &ldquo;Di tengah riuh dunia yang tergesa, kebijaksanaan sejati
              adalah duduk tenang di air hangat bersama sebutir yuzu.&rdquo;
            </blockquote>

            <p className="max-w-md text-sm leading-relaxed text-cocoa">
              Sebuah ruang editorial dan suaka digital yang didedikasikan untuk
              seni ketenangan, kehangatan sosial, dan kemewahan hidup yang
              tidak terburu-buru.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-cocoa">
              <Compass className="h-3.5 w-3.5 text-matcha" />
              <span>Navigasi Suaka</span>
            </div>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-espresso/85 transition-colors hover:text-matcha-deep"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-gold/60 transition-transform group-hover:scale-150 group-hover:bg-matcha" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Back to Top & Sanctuary Note */}
          <div className="md:col-span-2 flex flex-col items-start md:items-end justify-between gap-6">
            <motion.button
              type="button"
              onClick={scrollToTop}
              whileHover={{ y: -3, scale: 1.03 }}
              whileTap={{ scale: 0.94 }}
              className="group inline-flex items-center gap-2.5 rounded-full border border-espresso/15 bg-cream px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-espresso shadow-sm transition-colors hover:border-gold/50 hover:bg-espresso hover:text-cream"
            >
              <span>Kembali ke Atas</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-sand text-espresso transition-transform group-hover:-translate-y-0.5 group-hover:bg-gold group-hover:text-espresso">
                <ArrowUp className="h-3.5 w-3.5" />
              </span>
            </motion.button>

            <div className="flex items-center gap-1.5 text-xs text-cocoa md:text-right">
              <Sparkles className="h-3.5 w-3.5 text-gold shrink-0" />
              <span>Suhu Ideal: 40.5°C</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-espresso/10 pt-6 text-xs text-cocoa sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 Capybara Sanctuary. Dirancang dengan ketenangan &amp; kurasi
            editorial.
          </p>
          <p className="font-serif italic text-espresso/75">
            Hydrochoerus hydrochaeris — Master of Stillness
          </p>
        </div>
      </div>
    </footer>
  );
}
