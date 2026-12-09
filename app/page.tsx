"use client";

import Link from "next/link";
import { useState, type MouseEvent } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Sparkles,
  ArrowRight,
  Droplets,
  BookOpen,
  Gamepad2,
  Leaf,
  Sun,
  Waves,
  HeartHandshake,
} from "lucide-react";
import CapybaraIllustration from "@/components/CapybaraIllustration";

const HERO_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.13,
      delayChildren: 0.08,
    },
  },
};

const HERO_ITEM = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const PHILOSOPHY_PILLARS = [
  {
    id: "stillness",
    number: "01",
    title: "Diam yang Disengaja",
    subtitle: "Intentional Stillness",
    icon: Sun,
    quote: "Tidak semua momen menuntut aksi; sebagian hanya perlu dinikmati.",
    description:
      "Capybara menguasai seni hadir sepenuhnya tanpa tergesa-gesa. Ketika dunia memacu kecepatan, mereka memilih duduk diam menikmati cahaya matahari sore dan desau angin sungai.",
    ritual: "Tarik napas 4 detik, tahan 4 detik, hembuskan perlahan 6 detik.",
  },
  {
    id: "kinship",
    number: "02",
    title: "Kehadiran yang Menenteramkan",
    subtitle: "Gentle Kinship",
    icon: HeartHandshake,
    quote: "Ketenangan sejati adalah ruang aman bagi siapa pun yang singgah.",
    description:
      "Dikenal sebagai sahabat seluruh penghuni alam—dari burung hingga kura-kura—capybara memancarkan ketenangan yang membuat makhluk lain merasa diterima apa adanya.",
    ritual: "Sapa satu orang terdekat hari ini tanpa agenda, hanya kehangatan.",
  },
  {
    id: "yuzu",
    number: "03",
    title: "Keseimbangan Sebutir Yuzu",
    subtitle: "Poise in Warmth",
    icon: Waves,
    quote: "Air hangat melepaskan beban, aroma sitrus menjernihkan pikiran.",
    description:
      "Berendam di onsen yuzu musim dingin mengajarkan kita bahwa kemewahan terbesar bukan kemegahan bising, melainkan kehangatan sederhana yang memulihkan jiwa.",
    ritual: "Sisihkan 15 menit malam ini untuk ritual tenang tanpa layar.",
  },
] as const;

const EXPLORATION_HUB = [
  {
    href: "/spa",
    tag: "Bab I · Relaksasi",
    title: "Onsen & Yuzu Spa",
    description:
      "Racik pemandian air hangat pribadimu dengan yuzu segar, kelopak sakura, daun bambu, dan alunan lo-fi menenangkan.",
    cta: "Masuki Pemandian",
    icon: Droplets,
    accent: "from-[#6B8E78]/20 via-[#C5A059]/10 to-transparent",
    badgeColor: "bg-matcha/15 text-matcha-deep border-matcha/30",
    stats: "Zen Simulator & 3 Paket Eksklusif",
  },
  {
    href: "/ensiklopedia",
    tag: "Bab II · Kurasi Editorial",
    title: "Capypedia & Kuis",
    description:
      "Telusuri arsip kepribadian ikonik sang master ketenangan dan ikuti kuis untuk menemukan arketipe capybara dalam dirimu.",
    cta: "Buka Ensiklopedia",
    icon: BookOpen,
    accent: "from-[#C5A059]/20 via-[#F3EDE2] to-transparent",
    badgeColor: "bg-gold/15 text-gold-deep border-gold/35",
    stats: "Katalog Interaktif & Kuis Kepribadian",
  },
  {
    href: "/game",
    tag: "Bab III · Hiburan Tenang",
    title: "Zen Lounge & Mini-Game",
    description:
      "Tumpuk jeruk yuzu di atas kepala capybara, kumpulkan Zen Points, dan buka koleksi aksesori resor mewah.",
    cta: "Main di Lounge",
    icon: Gamepad2,
    accent: "from-[#2C221E]/10 via-[#C5A059]/15 to-transparent",
    badgeColor: "bg-espresso/10 text-espresso border-espresso/20",
    stats: "Yuzu Stack Clicker & Butik Aksesori",
  },
] as const;

interface TiltCardProps {
  item: (typeof EXPLORATION_HUB)[number];
}

function ExplorationTiltCard({ item }: TiltCardProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), {
    stiffness: 240,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), {
    stiffness: 240,
    damping: 22,
  });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const Icon = item.icon;

  return (
    <motion.div
      style={{ perspective: 1000 }}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        whileHover={{ y: -6 }}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[2rem] editorial-card p-7 sm:p-8 transition-shadow duration-300 hover:shadow-[0_30px_60px_-20px_rgba(44,34,30,0.2)]"
      >
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${item.accent} opacity-75 transition-opacity duration-300 group-hover:opacity-100`}
        />

        <div className="relative z-10 space-y-5">
          <div className="flex items-center justify-between gap-3">
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-wider ${item.badgeColor}`}
            >
              {item.tag}
            </span>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-espresso/10 bg-cream/90 text-espresso shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:border-gold/40">
              <Icon className="h-5 w-5 text-matcha-deep" />
            </span>
          </div>

          <div className="space-y-2.5">
            <h3 className="font-serif text-2xl font-semibold tracking-tight text-espresso">
              {item.title}
            </h3>
            <p className="text-sm leading-relaxed text-cocoa">
              {item.description}
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-8 pt-5 border-t border-espresso/10 flex items-center justify-between gap-4">
          <span className="text-xs font-medium text-cocoa/90">
            {item.stats}
          </span>
          <Link
            href={item.href}
            className="inline-flex items-center gap-2 rounded-full bg-espresso px-4 py-2 text-xs font-semibold text-cream transition-all duration-300 group-hover:bg-matcha-deep"
          >
            <span>{item.cta}</span>
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function HomePage() {
  const [activePillar, setActivePillar] = useState<string>(
    PHILOSOPHY_PILLARS[0].id
  );
  const selectedPillar =
    PHILOSOPHY_PILLARS.find((p) => p.id === activePillar) ??
    PHILOSOPHY_PILLARS[0];

  return (
    <div className="mx-auto max-w-6xl px-5 pb-10 sm:px-8">
      {/* HERO SECTION */}
      <section className="relative py-8 sm:py-14 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Editorial Copy with Stagger */}
          <motion.div
            variants={HERO_CONTAINER}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 space-y-7"
          >
            <motion.div variants={HERO_ITEM}>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-[#FFFDF9] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep shadow-sm">
                <Sparkles className="h-3.5 w-3.5 text-gold" />
                <span>Cozy Luxury &amp; Modern Editorial</span>
              </span>
            </motion.div>

            <motion.h1
              variants={HERO_ITEM}
              className="font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-espresso sm:text-5xl lg:text-6xl"
            >
              Menemukan{" "}
              <span className="italic font-normal text-matcha-deep">
                Kemewahan Sejati
              </span>{" "}
              dalam Ketenangan Capybara.
            </motion.h1>

            <motion.p
              variants={HERO_ITEM}
              className="max-w-xl text-base leading-relaxed text-cocoa sm:text-lg"
            >
              Selamat datang di{" "}
              <strong className="font-semibold text-espresso">
                Capybara Sanctuary
              </strong>
              —suaka digital bergaya editorial yang mengkurasi kehangatan onsen
              yuzu, kebijaksanaan alam, dan permainan relaksasi dalam satu ruang
              yang lembut dan elegan.
            </motion.p>

            <motion.div
              variants={HERO_ITEM}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.div whileTap={{ scale: 0.95 }}>
                <Link
                  href="/spa"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-espresso px-7 py-4 text-sm font-semibold tracking-wide text-cream shadow-[0_18px_38px_-12px_rgba(44,34,30,0.45)] transition-colors hover:bg-matcha-deep"
                >
                  {/* Hover shimmer streak */}
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
                  <Droplets className="h-4 w-4 text-gold" />
                  <span>Masuki Onsen Spa</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </motion.div>

              <motion.div whileTap={{ scale: 0.95 }}>
                <Link
                  href="/ensiklopedia"
                  className="inline-flex items-center gap-2.5 rounded-full border border-espresso/15 bg-[#FFFDF9]/90 px-6 py-4 text-sm font-semibold text-espresso transition-all hover:border-gold/50 hover:bg-sand"
                >
                  <BookOpen className="h-4 w-4 text-matcha-deep" />
                  <span>Jelajahi Capypedia</span>
                </Link>
              </motion.div>
            </motion.div>

            {/* Editorial Mini Metrics */}
            <motion.div
              variants={HERO_ITEM}
              className="grid grid-cols-3 gap-4 border-t border-espresso/10 pt-6 max-w-lg"
            >
              <div>
                <p className="font-serif text-2xl font-semibold text-espresso">
                  40.5°C
                </p>
                <p className="text-xs text-cocoa">Suhu Ideal Onsen</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-matcha-deep">
                  4 Ruang
                </p>
                <p className="text-xs text-cocoa">Pengalaman Terkurasi</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-gold-deep">
                  100%
                </p>
                <p className="text-xs text-cocoa">Filosofi Slow Living</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Luxury Floating Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              className="relative mx-auto max-w-md rounded-[2.5rem] editorial-card p-6 sm:p-8"
            >
              {/* Decorative Editorial Frame */}
              <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gold/15 blur-2xl" />
              <div className="absolute -bottom-6 -left-6 h-28 w-28 rounded-full bg-matcha/20 blur-2xl" />

              <div className="relative flex items-center justify-between border-b border-espresso/10 pb-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cocoa">
                    Edisi Kurasi Musim Ini
                  </p>
                  <p className="font-serif text-lg font-medium text-espresso">
                    Lord Yuzu of Sanctuary
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-matcha/15 px-3 py-1 text-xs font-medium text-matcha-deep">
                  <span className="h-2 w-2 rounded-full bg-matcha animate-pulse" />
                  Tenang
                </span>
              </div>

              <div className="my-4 flex items-center justify-center rounded-3xl bg-gradient-to-b from-[#FAF7F2] to-[#EFE6D6] p-4 border border-espresso/5">
                <CapybaraIllustration
                  variant="sanctuary"
                  yuzuStackCount={2}
                  accessories={{ onsenTowel: false }}
                  className="w-full max-w-[270px]"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-cocoa">
                <span className="inline-flex items-center gap-1.5">
                  <Leaf className="h-3.5 w-3.5 text-matcha" />
                  Aroma: Yuzu &amp; Cedarwood
                </span>
                <Link
                  href="/game"
                  className="font-semibold text-gold-deep underline decoration-gold/50 underline-offset-4 hover:text-espresso"
                >
                  Tumpuk Yuzu →
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* PHILOSOPHY SECTION: THE ART OF DOING NOTHING */}
      <motion.section
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="my-12 sm:my-20 rounded-[2.5rem] border border-espresso/10 bg-[#FFFDF9]/80 p-6 sm:p-10 lg:p-12 shadow-[0_24px_60px_-28px_rgba(44,34,30,0.14)]"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-espresso/10 pb-8">
          <div className="space-y-2 max-w-xl">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-matcha-deep">
              Filosofi Suaka
            </span>
            <h2 className="font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
              The Art of Doing Nothing
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-cocoa">
            Pilih salah satu pilar ketenangan di bawah ini untuk menyelami cara
            capybara memaknai waktu, keheningan, dan kemewahan batin.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Interactive Pillar Selector */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {PHILOSOPHY_PILLARS.map((pillar) => {
              const isSelected = pillar.id === activePillar;
              const Icon = pillar.icon;
              return (
                <motion.button
                  key={pillar.id}
                  type="button"
                  onClick={() => setActivePillar(pillar.id)}
                  whileTap={{ scale: 0.98 }}
                  className={`relative flex items-center gap-4 rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? "border-gold/50 bg-sand/90 shadow-sm"
                      : "border-espresso/8 bg-cream/60 hover:bg-sand/50"
                  }`}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? "bg-espresso text-gold"
                        : "bg-espresso/5 text-cocoa"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold tracking-widest text-gold-deep">
                        {pillar.number}
                      </span>
                      <span className="text-[11px] uppercase tracking-wider text-cocoa/70">
                        · {pillar.subtitle}
                      </span>
                    </div>
                    <p className="font-serif text-lg font-semibold text-espresso">
                      {pillar.title}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Animated Editorial Reflection Panel */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPillar.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="relative overflow-hidden rounded-3xl border border-gold/25 bg-gradient-to-br from-[#F6F0E6] via-[#FAF7F2] to-[#EBF1EC] p-7 sm:p-9"
              >
                <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
                  <span>Pilar {selectedPillar.number}</span>
                  <span>{selectedPillar.subtitle}</span>
                </div>

                <blockquote className="mt-4 font-serif text-2xl sm:text-3xl italic leading-snug text-espresso">
                  &ldquo;{selectedPillar.quote}&rdquo;
                </blockquote>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-cocoa">
                  {selectedPillar.description}
                </p>

                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-matcha/25 bg-[#FFFDF9]/80 p-4">
                  <Leaf className="mt-0.5 h-4 w-4 shrink-0 text-matcha-deep" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-matcha-deep">
                      Ritual Harian
                    </p>
                    <p className="mt-0.5 text-sm text-espresso/90">
                      {selectedPillar.ritual}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.section>

      {/* EXPLORATION HUB (3 LUXURY 3D PREVIEW CARDS) */}
      <section className="py-8 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-deep">
              Hub Eksplorasi
            </span>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-espresso sm:text-4xl">
              Tiga Ruang Pengalaman Suaka
            </h2>
          </div>
          <p className="max-w-md text-sm text-cocoa">
            Arahkan kursor pada kartu untuk merasakan kedalaman ruang, lalu
            lanjutkan perjalanan Anda ke setiap sayap Sanctuary.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {EXPLORATION_HUB.map((item) => (
            <ExplorationTiltCard key={item.href} item={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
