"use client";

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  Citrus,
  Flower2,
  Leaf,
  Music,
  Volume2,
  VolumeX,
  Thermometer,
  Clock,
  CheckCircle2,
  CalendarCheck,
  X,
  ArrowRight,
  RotateCcw,
} from "lucide-react";
import CapybaraIllustration from "@/components/CapybaraIllustration";

type ElementKey = "yuzu" | "sakura" | "bamboo" | "lofi";

interface OnsenElement {
  id: ElementKey;
  label: string;
  tagline: string;
  zenBonus: number;
  icon: typeof Citrus;
  activeBg: string;
  pillColor: string;
}

const ONSEN_ELEMENTS: OnsenElement[] = [
  {
    id: "yuzu",
    label: "Buah Yuzu Segar",
    tagline: "Aroma sitrus hangat & minyak atsiri alami",
    zenBonus: 25,
    icon: Citrus,
    activeBg: "from-[#F5CA69]/30 to-[#C5A059]/15 border-gold/60",
    pillColor: "bg-gold/20 text-gold-deep",
  },
  {
    id: "sakura",
    label: "Kelopak Sakura",
    tagline: "Kelembutan kelopak bunga musim semi",
    zenBonus: 25,
    icon: Flower2,
    activeBg: "from-[#E8B4B8]/30 to-[#F3EDE2] border-[#D38D95]/60",
    pillColor: "bg-[#E8B4B8]/30 text-[#7D434A]",
  },
  {
    id: "bamboo",
    label: "Daun Bambu",
    tagline: "Kesegaran mineral hutan & energi matcha",
    zenBonus: 25,
    icon: Leaf,
    activeBg: "from-[#6B8E78]/30 to-[#EBF2ED] border-matcha/60",
    pillColor: "bg-matcha/20 text-matcha-deep",
  },
  {
    id: "lofi",
    label: "Musik Lo-fi",
    tagline: "Alunan nada pentatonik tenang 432Hz",
    zenBonus: 25,
    icon: Music,
    activeBg: "from-[#2C221E]/15 to-[#C5A059]/15 border-espresso/40",
    pillColor: "bg-espresso/10 text-espresso",
  },
];

interface SpaPackage {
  id: string;
  tier: string;
  name: string;
  duration: string;
  price: string;
  description: string;
  highlights: string[];
  featured?: boolean;
}

const SPA_PACKAGES: SpaPackage[] = [
  {
    id: "yuzu-hinoki",
    tier: "Signature Soak",
    name: "Ritual Yuzu Hinoki",
    duration: "60 Menit",
    price: "Rp 480.000",
    description:
      "Berendam dalam bak kayu cemara hinoki hangat berisi puluhan buah yuzu utuh yang memulihkan otot dan menjernihkan pikiran.",
    highlights: [
      "Kolam hinoki privat bersuhu 40.5°C",
      "Teh matcha panas & wagashi artisanal",
      "Handuk linen hangat beraroma cedar",
    ],
  },
  {
    id: "matcha-sakura",
    tier: "Kurasi Terpopuler",
    name: "Eksklusif Matcha & Sakura Soak",
    duration: "90 Menit",
    price: "Rp 750.000",
    description:
      "Kombinasi infusi teh hijau matcha organik dan kelopak sakura lembut dengan sesi relaksasi akustik bersama capybara.",
    highlights: [
      "Infusi matcha Uji & kelopak sakura asli",
      "Pijat bahu & kepala 25 menit",
      "Sesi pengamatan capybara dari dek bambu",
    ],
    featured: true,
  },
  {
    id: "sanctuary-full",
    tier: "Royal Retreat",
    name: "Sanctuary Full-Day Stillness",
    duration: "180 Menit",
    price: "Rp 1.290.000",
    description:
      "Pengalaman paling paripurna: akses penuh ruang meditasi, onsen multi-elemen, makan siang editorial, dan kenangan eksklusif.",
    highlights: [
      "Akses privat taman onsen terbuka",
      "Set menu editorial & ritual teh sore",
      "Kit minyak esensial Yuzu Sanctuary dibawa pulang",
    ],
  },
];

const BUBBLES = [
  { left: "14%", delay: 0, duration: 4.4, size: 10 },
  { left: "26%", delay: 1.1, duration: 5.2, size: 14 },
  { left: "41%", delay: 0.5, duration: 3.9, size: 8 },
  { left: "58%", delay: 1.8, duration: 4.8, size: 12 },
  { left: "73%", delay: 0.7, duration: 5.5, size: 15 },
  { left: "86%", delay: 1.4, duration: 4.2, size: 9 },
];

const STEAM_WISPS = [
  { left: "18%", delay: 0, width: 56 },
  { left: "44%", delay: 1.2, width: 72 },
  { left: "70%", delay: 2.1, width: 60 },
];

export default function SpaPage() {
  const [activeElements, setActiveElements] = useState<Record<ElementKey, boolean>>({
    yuzu: true,
    sakura: false,
    bamboo: false,
    lofi: false,
  });

  const [selectedPackage, setSelectedPackage] = useState<SpaPackage | null>(null);
  const [guestName, setGuestName] = useState("");
  const [preferredTime, setPreferredTime] = useState("16:30 — Senja Hangat");
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  // Web Audio API subtle Lo-fi ambient synthesizer when Musik Lo-fi is toggled on
  const audioCtxRef = useRef<AudioContext | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!activeElements.lofi) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
      return;
    }

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      // Soft pentatonic chime notes (C4, D4, E4, G4, A4, C5)
      const notes = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
      let step = 0;

      const playChime = () => {
        if (ctx.state === "suspended") {
          ctx.resume().catch(() => {});
        }
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const filter = ctx.createBiquadFilter();

        osc.type = "sine";
        const noteFreq = notes[step % notes.length];
        step += 2;
        osc.frequency.setValueAtTime(noteFreq, now);

        filter.type = "lowpass";
        filter.frequency.setValueAtTime(900, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.035, now + 0.35);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 2.7);
      };

      playChime();
      intervalRef.current = setInterval(playChime, 2400);
    } catch {
      // Browser blocked autoplay or AudioContext unavailable; visual equalizer still animates
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
        audioCtxRef.current = null;
      }
    };
  }, [activeElements.lofi]);

  const toggleElement = (key: ElementKey) => {
    setActiveElements((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetPool = () => {
    setActiveElements({
      yuzu: false,
      sakura: false,
      bamboo: false,
      lofi: false,
    });
  };

  const zenScore = ONSEN_ELEMENTS.reduce(
    (total, el) => (activeElements[el.id] ? total + el.zenBonus : total),
    0
  );

  const zenLevel =
    zenScore === 100
      ? "Nirwana Capybara"
      : zenScore >= 75
        ? "Ketenangan Murni"
        : zenScore >= 50
          ? "Hangat Harmonis"
          : zenScore >= 25
            ? "Tenang Awal"
            : "Kolam Siap Diracik";

  // Dynamic pool aura & water color based on active elements
  const getPoolColors = () => {
    if (activeElements.sakura && activeElements.yuzu && activeElements.bamboo) {
      return {
        aura: "radial-gradient(circle at 50% 45%, rgba(197,160,89,0.34), rgba(107,142,120,0.28), rgba(232,180,184,0.22))",
        water: "#7D9B84",
      };
    }
    if (activeElements.sakura && !activeElements.bamboo) {
      return {
        aura: "radial-gradient(circle at 50% 45%, rgba(232,180,184,0.38), rgba(197,160,89,0.2), transparent)",
        water: "#B58D8E",
      };
    }
    if (activeElements.bamboo) {
      return {
        aura: "radial-gradient(circle at 50% 45%, rgba(107,142,120,0.36), rgba(197,160,89,0.18), transparent)",
        water: "#6B8E78",
      };
    }
    if (activeElements.yuzu) {
      return {
        aura: "radial-gradient(circle at 50% 45%, rgba(245,202,105,0.34), rgba(197,160,89,0.18), transparent)",
        water: "#8FA88E",
      };
    }
    return {
      aura: "radial-gradient(circle at 50% 45%, rgba(145,168,164,0.25), transparent)",
      water: "#7F9996",
    };
  };

  const poolTheme = getPoolColors();

  const openReservationModal = (pkg: SpaPackage) => {
    setSelectedPackage(pkg);
    setBookingConfirmed(false);
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingConfirmed(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-8">
      {/* Header */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="py-8 sm:py-12"
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between border-b border-espresso/10 pb-8">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-matcha/35 bg-matcha/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-matcha-deep">
              <Sparkles className="h-3.5 w-3.5 text-gold-deep" />
              <span>Onsen &amp; Yuzu Spa</span>
            </span>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
              Simulator{" "}
              <span className="italic font-normal text-matcha-deep">
                Custom Yuzu Onsen
              </span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-cocoa">
              Tambahkan elemen botani dan alunan musik ke dalam kolam air hangat
              pribadi. Amati perubahan aura kolam, gelembung uap, serta tingkat
              ketenangan pada Zen Meter.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start md:self-end rounded-2xl border border-espresso/10 bg-[#FFFDF9] px-4 py-3 shadow-sm">
            <Thermometer className="h-5 w-5 text-gold-deep" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-cocoa">
                Temperatur Kolam
              </p>
              <p className="font-serif text-lg font-semibold text-espresso">
                {40 + (zenScore / 100) * 1.5}°C
              </p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* INTERACTIVE ONSEN SIMULATOR */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Visual Pool */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7 relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] border border-espresso/12 bg-[#EFE7DA] p-6 sm:p-8 shadow-[0_28px_60px_-24px_rgba(44,34,30,0.2)]"
        >
          {/* Dynamic Aura Layer */}
          <motion.div
            animate={{ background: poolTheme.aura }}
            transition={{ duration: 0.8 }}
            className="pointer-events-none absolute inset-0"
          />

          {/* Top Bar Inside Pool Card */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-espresso/10 bg-[#FAF7F2]/85 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-matcha animate-pulse" />
              <span className="text-xs font-semibold text-espresso">
                Status: {zenLevel}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {activeElements.lofi ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-espresso px-3 py-1.5 text-xs font-medium text-cream">
                  <Volume2 className="h-3.5 w-3.5 text-gold" />
                  <span>Lo-fi Aktif</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F2]/75 px-3 py-1.5 text-xs text-cocoa">
                  <VolumeX className="h-3.5 w-3.5" />
                  <span>Hening Alami</span>
                </span>
              )}
              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={resetPool}
                title="Reset Elemen Kolam"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-espresso/15 bg-[#FAF7F2]/85 text-cocoa hover:text-espresso"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </motion.button>
            </div>
          </div>

          {/* Interactive Bath Stage */}
          <div className="relative z-10 my-6 flex min-h-[320px] sm:min-h-[360px] items-end justify-center overflow-hidden rounded-[2rem] border border-espresso/12 bg-gradient-to-b from-[#FAF7F2]/80 via-[#F2E9DB]/70 to-[#DFD3BF]/85 px-4 pt-12 pb-2 shadow-inner">
            {/* Rising Steam Wisps */}
            {STEAM_WISPS.map((steam, idx) => (
              <motion.div
                key={`steam-${idx}`}
                style={{ left: steam.left, width: steam.width }}
                animate={{
                  y: [-10, -110],
                  opacity: [0, 0.45, 0],
                  scale: [0.85, 1.35],
                }}
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  delay: steam.delay,
                  ease: "easeOut",
                }}
                className="pointer-events-none absolute bottom-24 h-24 rounded-full bg-white/60 blur-2xl"
              />
            ))}

            {/* Floating Yuzu Fruits in Bath */}
            <AnimatePresence>
              {activeElements.yuzu && (
                <>
                  {[
                    { left: "12%", bottom: "18%", delay: 0 },
                    { left: "24%", bottom: "10%", delay: 0.4 },
                    { right: "14%", bottom: "16%", delay: 0.8 },
                    { right: "26%", bottom: "9%", delay: 1.2 },
                  ].map((pos, idx) => (
                    <motion.div
                      key={`float-yuzu-${idx}`}
                      initial={{ opacity: 0, scale: 0, y: -20 }}
                      animate={{
                        opacity: 1,
                        scale: 1,
                        y: [0, -6, 0],
                        rotate: [-4, 5, -4],
                      }}
                      exit={{ opacity: 0, scale: 0 }}
                      transition={{
                        y: {
                          duration: 3.4 + idx * 0.4,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: pos.delay,
                        },
                        rotate: {
                          duration: 4.2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        },
                        opacity: { duration: 0.35 },
                        scale: { type: "spring", stiffness: 320, damping: 20 },
                      }}
                      style={{
                        left: pos.left,
                        right: pos.right,
                        bottom: pos.bottom,
                      }}
                      className="pointer-events-none absolute z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#A6741D] bg-gradient-to-br from-[#F7D174] to-[#D4972B] shadow-md"
                    >
                      <span className="h-2 w-3 -translate-y-4 rounded-full bg-matcha" />
                    </motion.div>
                  ))}
                </>
              )}
            </AnimatePresence>

            {/* Drifting Sakura Petals */}
            <AnimatePresence>
              {activeElements.sakura && (
                <>
                  {[
                    { left: "18%", delay: 0, rot: 25 },
                    { left: "38%", delay: 0.9, rot: -35 },
                    { left: "62%", delay: 0.4, rot: 45 },
                    { left: "82%", delay: 1.4, rot: -20 },
                  ].map((petal, idx) => (
                    <motion.div
                      key={`sakura-${idx}`}
                      initial={{ opacity: 0, y: -30 }}
                      animate={{
                        opacity: [0, 0.9, 0.9, 0],
                        y: [-20, 210],
                        x: [0, idx % 2 === 0 ? 18 : -18, 0],
                        rotate: [petal.rot, petal.rot + 120],
                      }}
                      exit={{ opacity: 0 }}
                      transition={{
                        duration: 6.2,
                        repeat: Infinity,
                        delay: petal.delay,
                        ease: "easeInOut",
                      }}
                      style={{ left: petal.left, top: "8%" }}
                      className="pointer-events-none absolute z-20 h-3.5 w-5 rounded-tl-full rounded-br-full bg-gradient-to-br from-[#F7D4D8] to-[#DF9CA4] shadow-sm"
                    />
                  ))}
                </>
              )}
            </AnimatePresence>

            {/* Bamboo Leaves Accent */}
            <AnimatePresence>
              {activeElements.bamboo && (
                <>
                  <motion.div
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0, rotate: [0, 3, 0] }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{
                      rotate: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
                    }}
                    className="pointer-events-none absolute left-4 top-6 z-20 flex flex-col gap-1.5"
                  >
                    <span className="h-3 w-12 rounded-full bg-matcha/85 -rotate-12 shadow-sm" />
                    <span className="h-3 w-16 rounded-full bg-matcha-deep/85 rotate-6 shadow-sm" />
                    <span className="h-2.5 w-10 rounded-full bg-matcha/75 -rotate-6 shadow-sm" />
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0, rotate: [0, -3, 0] }}
                    exit={{ opacity: 0, x: 24 }}
                    transition={{
                      rotate: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
                    }}
                    className="pointer-events-none absolute right-4 top-8 z-20 flex flex-col items-end gap-1.5"
                  >
                    <span className="h-3 w-14 rounded-full bg-matcha-deep/80 rotate-12 shadow-sm" />
                    <span className="h-2.5 w-11 rounded-full bg-matcha/85 -rotate-6 shadow-sm" />
                  </motion.div>
                </>
              )}
            </AnimatePresence>

            {/* Capybara in Onsen */}
            <div className="relative z-10 w-full max-w-[330px]">
              <CapybaraIllustration
                variant="onsen"
                yuzuStackCount={activeElements.yuzu ? 1 : 0}
                accessories={{ onsenTowel: true }}
                waterColor={poolTheme.water}
                className="w-full"
              />
            </div>

            {/* Rising Water Bubbles */}
            {BUBBLES.map((b, idx) => (
              <motion.span
                key={`bubble-${idx}`}
                style={{
                  left: b.left,
                  width: b.size,
                  height: b.size,
                }}
                animate={{
                  y: [0, -90],
                  opacity: [0, 0.65, 0],
                  scale: [0.7, 1.15],
                }}
                transition={{
                  duration: b.duration,
                  repeat: Infinity,
                  delay: b.delay,
                  ease: "easeOut",
                }}
                className="pointer-events-none absolute bottom-6 z-20 rounded-full border border-white/75 bg-white/35 backdrop-blur-xs"
              />
            ))}
          </div>

          {/* Zen Meter Progress */}
          <div className="relative z-10 space-y-2.5 rounded-2xl border border-espresso/10 bg-[#FAF7F2]/90 p-4 backdrop-blur-sm">
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <span className="font-semibold uppercase tracking-wider text-cocoa">
                Zen Meter Dinamis
              </span>
              <span className="font-serif text-lg font-semibold text-espresso">
                {zenScore}%{" "}
                <span className="font-sans text-xs font-medium text-matcha-deep">
                  · {zenLevel}
                </span>
              </span>
            </div>
            <div className="h-3 w-full overflow-hidden rounded-full bg-espresso/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${zenScore}%` }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
                className="h-full rounded-full bg-gradient-to-r from-matcha via-gold to-matcha-deep"
              />
            </div>
          </div>
        </motion.div>

        {/* Right: Element Control Panel */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="rounded-[2.2rem] editorial-card p-6 sm:p-7 space-y-5 flex-1">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
                Racik Elemen Relaksasi
              </p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-espresso">
                Pilih Bahan Onsen Anda
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-cocoa">
                Klik tombol di bawah untuk menambahkan atau melepas elemen ke
                kolam pemandian secara instan.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {ONSEN_ELEMENTS.map((item) => {
                const isActive = activeElements[item.id];
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    onClick={() => toggleElement(item.id)}
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.96 }}
                    className={`flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                      isActive
                        ? `bg-gradient-to-r ${item.activeBg} shadow-sm`
                        : "border-espresso/10 bg-[#FFFDF9]/80 hover:border-espresso/25"
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isActive
                            ? "bg-espresso text-gold"
                            : "bg-sand text-cocoa"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-espresso">
                          {item.label}
                        </p>
                        <p className="text-xs text-cocoa">{item.tagline}</p>
                      </div>
                    </div>

                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold ${
                        isActive
                          ? item.pillColor
                          : "bg-espresso/5 text-cocoa/80"
                      }`}
                    >
                      {isActive ? "Aktif" : `+${item.zenBonus}%`}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Lo-fi Visualizer Strip */}
            <AnimatePresence>
              {activeElements.lofi && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="flex items-center justify-between rounded-2xl border border-espresso/10 bg-espresso px-4 py-3 text-cream">
                    <div className="text-xs">
                      <p className="font-semibold text-gold">
                        Sedang Memutar: Sanctuary Rain &amp; Chimes
                      </p>
                      <p className="text-[11px] text-cream/70">
                        Sintesis audio ambient lembut aktif
                      </p>
                    </div>
                    <div className="flex items-end gap-1 h-5">
                      {[0.4, 0.9, 0.6, 1, 0.5].map((h, idx) => (
                        <motion.span
                          key={idx}
                          animate={{ scaleY: [0.35, h, 0.35] }}
                          transition={{
                            duration: 0.9 + idx * 0.15,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="w-1 h-5 origin-bottom rounded-full bg-gold"
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* EXCLUSIVE SPA PACKAGES */}
      <section className="mt-16 sm:mt-20">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
              Kurasi Perawatan
            </span>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
              Paket Spa Eksklusif
            </h2>
          </div>
          <p className="max-w-md text-sm text-cocoa">
            Setiap sesi dirancang dengan privasi penuh, bahan botani organik,
            dan ketenangan tanpa gangguan.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SPA_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className={`relative flex flex-col justify-between rounded-[2rem] p-7 transition-shadow ${
                pkg.featured
                  ? "border-2 border-gold/60 bg-gradient-to-b from-[#FFFDF9] to-[#F3EAD8] shadow-[0_26px_60px_-20px_rgba(197,160,89,0.28)]"
                  : "editorial-card"
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${
                      pkg.featured
                        ? "bg-gold/20 text-gold-deep"
                        : "bg-matcha/15 text-matcha-deep"
                    }`}
                  >
                    {pkg.tier}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-cocoa">
                    <Clock className="h-3.5 w-3.5 text-gold-deep" />
                    {pkg.duration}
                  </span>
                </div>

                <div>
                  <h3 className="font-serif text-2xl font-semibold text-espresso">
                    {pkg.name}
                  </h3>
                  <p className="mt-1 font-serif text-xl font-medium text-gold-deep">
                    {pkg.price}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-cocoa">
                  {pkg.description}
                </p>

                <ul className="space-y-2 border-t border-espresso/10 pt-4">
                  {pkg.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-espresso/90"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-matcha-deep" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => openReservationModal(pkg)}
                className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-semibold transition-colors ${
                  pkg.featured
                    ? "bg-espresso text-cream hover:bg-matcha-deep"
                    : "border border-espresso/20 bg-cream text-espresso hover:bg-espresso hover:text-cream"
                }`}
              >
                <CalendarCheck className="h-4 w-4 text-gold" />
                <span>Reservasi Sesi</span>
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Next Page CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-espresso/10 bg-[#FFFDF9]/90 p-7 sm:flex-row sm:items-center"
        >
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-matcha-deep">
              Eksplorasi Selanjutnya
            </p>
            <h3 className="font-serif text-2xl font-semibold text-espresso">
              Penasaran dengan Kepribadian Sang Capybara?
            </h3>
            <p className="text-sm text-cocoa">
              Buka Capypedia untuk membaca katalog fakta unik dan ikuti kuis
              interaktif kami.
            </p>
          </div>
          <motion.div whileTap={{ scale: 0.95 }}>
            <Link
              href="/ensiklopedia"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-matcha-deep px-6 py-3.5 text-sm font-semibold text-cream shadow-md transition-colors hover:bg-espresso"
            >
              <span>Menuju Capypedia</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* RESERVATION MODAL */}
      <AnimatePresence>
        {selectedPackage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/45 p-4 backdrop-blur-sm"
            onClick={() => setSelectedPackage(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-gold/30 bg-[#FAF7F2] p-7 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedPackage(null)}
                aria-label="Tutup modal reservasi"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-espresso/10 bg-sand/70 text-cocoa hover:text-espresso"
              >
                <X className="h-4 w-4" />
              </button>

              {!bookingConfirmed ? (
                <form onSubmit={handleConfirmBooking} className="space-y-5">
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-deep">
                      Konfirmasi Reservasi
                    </span>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-espresso">
                      {selectedPackage.name}
                    </h3>
                    <p className="mt-1 text-xs text-cocoa">
                      {selectedPackage.duration} · {selectedPackage.price} ·
                      Racikan Zen Anda ({zenScore}%) siap disiapkan
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <label
                        htmlFor="guest-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-cocoa mb-1.5"
                      >
                        Nama Tamu
                      </label>
                      <input
                        id="guest-name"
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Contoh: Nadia Pratama"
                        className="w-full rounded-xl border border-espresso/15 bg-[#FFFDF9] px-4 py-2.5 text-sm text-espresso outline-none focus:border-matcha"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="session-time"
                        className="block text-xs font-semibold uppercase tracking-wider text-cocoa mb-1.5"
                      >
                        Waktu Sesi Pilihan
                      </label>
                      <select
                        id="session-time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                        className="w-full rounded-xl border border-espresso/15 bg-[#FFFDF9] px-4 py-2.5 text-sm text-espresso outline-none focus:border-matcha"
                      >
                        <option>10:00 — Embun Pagi</option>
                        <option>16:30 — Senja Hangat</option>
                        <option>19:30 — Malam Lentera</option>
                      </select>
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    whileTap={{ scale: 0.96 }}
                    className="w-full rounded-full bg-espresso py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-matcha-deep"
                  >
                    Konfirmasi Sesi Privat
                  </motion.button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-4 text-center space-y-4"
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-matcha/20 text-matcha-deep">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
                      Reservasi Diterima
                    </p>
                    <h3 className="font-serif text-2xl font-semibold text-espresso">
                      Kolam Hangat Menanti, {guestName || "Tamu Istimewa"}
                    </h3>
                    <p className="text-sm text-cocoa">
                      Sesi <strong>{selectedPackage.name}</strong> pada pukul{" "}
                      <strong>{preferredTime}</strong> telah tercatat dengan
                      preferensi Zen Meter {zenScore}%.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPackage(null)}
                    className="mt-2 inline-flex items-center rounded-full bg-espresso px-6 py-2.5 text-xs font-semibold text-cream hover:bg-matcha-deep"
                  >
                    Tutup Notifikasi
                  </button>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
