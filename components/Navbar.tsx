"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Home,
  Droplets,
  BookOpen,
  Gamepad2,
  Menu,
  X,
  Sparkles,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Home", subtitle: "Beranda", icon: Home },
  { href: "/spa", label: "Onsen Spa", subtitle: "Pemandian Yuzu", icon: Droplets },
  { href: "/ensiklopedia", label: "Capypedia", subtitle: "Ensiklopedia & Kuis", icon: BookOpen },
  { href: "/game", label: "Zen Lounge", subtitle: "Mini-Game & Toko", icon: Gamepad2 },
] as const;

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
      <div className="mx-auto max-w-6xl pointer-events-auto">
        <motion.nav
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Navigasi Utama"
          className={`relative flex items-center justify-between rounded-full px-4 py-2.5 sm:px-6 sm:py-3 backdrop-blur-md transition-all duration-300 ${
            scrolled
              ? "bg-[#FAF7F2]/88 border border-espresso/12 shadow-[0_14px_40px_-14px_rgba(44,34,30,0.16)]"
              : "bg-[#FAF7F2]/75 border border-espresso/10 shadow-[0_8px_30px_-12px_rgba(44,34,30,0.08)]"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#F3EDE2] to-[#E6DCCB] border border-gold/40 shadow-inner transition-transform duration-300 group-hover:scale-105">
              {/* Minimalist Capybara + Yuzu Crest */}
              <svg
                viewBox="0 0 40 40"
                className="h-6 w-6 text-espresso"
                fill="none"
                aria-hidden="true"
              >
                <ellipse cx="20" cy="24" rx="11" ry="8.5" fill="#8C674E" />
                <ellipse cx="14.5" cy="24" rx="4.2" ry="3.4" fill="#6F4E39" />
                <circle cx="24.5" cy="17.5" r="1.7" fill="#6F4E39" />
                <path
                  d="M17 21.5C17.8 21.5 18.6 21.8 19.2 22.3"
                  stroke="#2C221E"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                />
                <circle cx="12.6" cy="23.4" r="0.8" fill="#2C221E" />
                {/* Golden Yuzu */}
                <circle cx="20" cy="12" r="4.2" fill="#C5A059" />
                <path
                  d="M20 7.6C21.8 6.4 23.6 7.1 23.8 8.3C22.4 8.7 21 8.5 20 7.6Z"
                  fill="#6B8E78"
                />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base sm:text-lg font-semibold tracking-tight text-espresso leading-none">
                Capybara Sanctuary
              </span>
              <span className="mt-0.5 text-[10px] uppercase tracking-[0.22em] text-cocoa">
                Editorial Retreat
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive
                      ? "text-espresso"
                      : "text-cocoa hover:text-espresso"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 transition-colors ${
                      isActive ? "text-matcha-deep" : "text-cocoa/70"
                    }`}
                  />
                  <span>{item.label}</span>
                  {isActive && (
                    <>
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full bg-sand/90 border border-gold/25"
                      />
                      <motion.span
                        layoutId="navbar-active-underline"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute bottom-1 left-4 right-4 h-[2px] rounded-full bg-gradient-to-r from-matcha via-gold to-matcha"
                      />
                    </>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Action Pill + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <Link
              href="/spa"
              className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-espresso px-4 py-2 text-xs font-medium tracking-wide text-cream transition-all hover:bg-matcha-deep hover:shadow-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span>Reservasi Onsen</span>
            </Link>

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
              aria-expanded={mobileOpen}
              className="flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-espresso/12 bg-sand/70 text-espresso transition-colors hover:bg-sand"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <X className="h-5 w-5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.18 }}
                  >
                    <Menu className="h-5 w-5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-2.5 overflow-hidden rounded-3xl border border-espresso/12 bg-[#FAF7F2]/95 p-3 backdrop-blur-xl shadow-[0_24px_60px_-15px_rgba(44,34,30,0.22)] md:hidden"
            >
              <div className="flex flex-col gap-1.5">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.045 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-colors ${
                          isActive
                            ? "bg-sand border border-gold/30 text-espresso"
                            : "text-cocoa hover:bg-sand/60 hover:text-espresso"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                              isActive
                                ? "bg-matcha/20 text-matcha-deep"
                                : "bg-espresso/5 text-cocoa"
                            }`}
                          >
                            <Icon className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-sm font-semibold leading-tight">
                              {item.label}
                            </p>
                            <p className="text-xs text-cocoa/80">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                        {isActive && (
                          <span className="h-2 w-2 rounded-full bg-gold" />
                        )}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
