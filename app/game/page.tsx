"use client";

import Link from "next/link";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Gamepad2,
  Sparkles,
  Citrus,
  Crown,
  Glasses,
  Sun,
  Wind,
  ShoppingBag,
  Check,
  Lock,
  Star,
  Leaf,
  Award,
  ArrowLeft,
} from "lucide-react";
import CapybaraIllustration, {
  type CapybaraAccessories,
} from "@/components/CapybaraIllustration";

type AccessoryKey = keyof CapybaraAccessories;

interface ShopAccessory {
  id: AccessoryKey;
  name: string;
  subtitle: string;
  cost: number;
  icon: typeof Glasses;
  tag: string;
}

const SHOP_ACCESSORIES: ShopAccessory[] = [
  {
    id: "sunglasses",
    name: "Kacamata Hitam Klasik",
    subtitle: "Bingkai emas tipis & lensa espresso sejuk",
    cost: 30,
    icon: Glasses,
    tag: "Gaya Editorial",
  },
  {
    id: "onsenTowel",
    name: "Handuk Onsen Putih",
    subtitle: "Katun organik terlipat rapi di kepala",
    cost: 60,
    icon: Wind,
    tag: "Klasik Spa",
  },
  {
    id: "strawHat",
    name: "Topi Jerami Resort",
    subtitle: "Anyaman halus berpita matcha sanctuary",
    cost: 110,
    icon: Sun,
    tag: "Musim Panas",
  },
  {
    id: "rubberDuck",
    name: "Bebek Karet Emas",
    subtitle: "Sahabat mungil berlapis emas mengilap",
    cost: 180,
    icon: Crown,
    tag: "Edisi Kolektor",
  },
];

interface FloatingParticle {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  kind: "star" | "leaf";
  pointsLabel?: string;
}

export default function ZenLoungePage() {
  const [zenPoints, setZenPoints] = useState(20);
  const [totalHarvested, setTotalHarvested] = useState(0);
  const [yuzuStack, setYuzuStack] = useState(1);
  const [particles, setParticles] = useState<FloatingParticle[]>([]);
  const [unlocked, setUnlocked] = useState<Record<AccessoryKey, boolean>>({
    sunglasses: false,
    strawHat: false,
    onsenTowel: false,
    rubberDuck: false,
  });
  const [equipped, setEquipped] = useState<CapybaraAccessories>({
    sunglasses: false,
    strawHat: false,
    onsenTowel: false,
    rubberDuck: false,
  });
  const [statusToast, setStatusToast] = useState<string | null>(null);

  const particleIdRef = useRef(1);

  const spawnParticles = (earned: number) => {
    const baseId = particleIdRef.current;
    particleIdRef.current += 6;

    const offsets = [
      { dx: -64, dy: -85, kind: "star" as const },
      { dx: -24, dy: -110, kind: "leaf" as const },
      { dx: 22, dy: -105, kind: "star" as const },
      { dx: 68, dy: -82, kind: "leaf" as const },
      { dx: 0, dy: -130, kind: "star" as const, pointsLabel: `+${earned}` },
    ];

    const created: FloatingParticle[] = offsets.map((o, idx) => ({
      id: baseId + idx,
      x: 50 + (idx - 2) * 8,
      y: 42,
      dx: o.dx,
      dy: o.dy,
      kind: o.kind,
      pointsLabel: o.pointsLabel,
    }));

    setParticles((prev) => [...prev.slice(-18), ...created]);

    setTimeout(() => {
      const ids = new Set(created.map((p) => p.id));
      setParticles((prev) => prev.filter((p) => !ids.has(p.id)));
    }, 950);
  };

  const handleStackYuzu = () => {
    const nextStack = yuzuStack >= 10 ? 1 : yuzuStack + 1;
    const isTowerComplete = yuzuStack === 9;
    const earned = isTowerComplete ? 35 : 10 + Math.floor(yuzuStack / 3) * 2;

    setYuzuStack(nextStack);
    setZenPoints((prev) => prev + earned);
    setTotalHarvested((prev) => prev + 1);
    spawnParticles(earned);

    if (isTowerComplete) {
      setStatusToast("Menara 10 Yuzu Sempurna! Bonus +35 Zen Points.");
    } else if (yuzuStack === 10) {
      setStatusToast("Menara baru dimulai dari yuzu pertama yang tenang.");
    }
  };

  const handleHarvestTower = () => {
    if (yuzuStack < 3) return;
    const bonus = yuzuStack * 12;
    setZenPoints((prev) => prev + bonus);
    setYuzuStack(0);
    spawnParticles(bonus);
    setStatusToast(
      `Panen Menara Yuzu berhasil! Anda meraih +${bonus} Zen Points.`
    );
  };

  const handleAccessoryAction = (item: ShopAccessory) => {
    if (unlocked[item.id]) {
      setEquipped((prev) => {
        const nextVal = !prev[item.id];
        setStatusToast(
          nextVal
            ? `${item.name} dikenakan pada Capybara.`
            : `${item.name} dilepas sementara.`
        );
        return { ...prev, [item.id]: nextVal };
      });
      return;
    }

    if (zenPoints < item.cost) {
      setStatusToast(
        `Zen Points belum cukup. Butuh ${item.cost - zenPoints} poin lagi untuk ${item.name}.`
      );
      return;
    }

    setZenPoints((prev) => prev - item.cost);
    setUnlocked((prev) => ({ ...prev, [item.id]: true }));
    setEquipped((prev) => ({ ...prev, [item.id]: true }));
    setStatusToast(`${item.name} berhasil dibuka & langsung dikenakan!`);
  };

  const unlockedCount = Object.values(unlocked).filter(Boolean).length;

  const zenRank =
    unlockedCount === 4
      ? "Kolektor Agung Sanctuary"
      : totalHarvested >= 20
        ? "Grandmaster Yuzu Stack"
        : totalHarvested >= 8
          ? "Penyeimbang Harmonis"
          : "Tamu Zen Lounge";

  return (
    <div className="mx-auto max-w-6xl px-5 pb-12 sm:px-8">
      {/* Header */}
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="py-8 sm:py-12 border-b border-espresso/10"
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-matcha/35 bg-matcha/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-matcha-deep">
              <Gamepad2 className="h-3.5 w-3.5 text-gold-deep" />
              <span>Zen Lounge &amp; Mini-Game</span>
            </span>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
              Yuzu Stack &amp;{" "}
              <span className="italic font-normal text-gold-deep">
                Zen Clicker
              </span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-cocoa">
              Tekan tombol di bawah untuk menumpuk jeruk yuzu ke atas kepala
              capybara, kumpulkan Zen Points dengan tenang, dan hiasi capybara
              dengan koleksi aksesori resor mewah.
            </p>
          </div>

          {/* Live Points Wallet */}
          <div className="flex items-center gap-4 self-start md:self-end rounded-2xl border border-gold/40 bg-[#FFFDF9] px-5 py-3.5 shadow-sm">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-espresso text-gold">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-cocoa">
                Saldo Zen Points
              </p>
              <motion.p
                key={zenPoints}
                initial={{ scale: 1.18, color: "#C5A059" }}
                animate={{ scale: 1, color: "#2C221E" }}
                transition={{ duration: 0.25 }}
                className="font-serif text-2xl font-semibold leading-tight"
              >
                {zenPoints} <span className="text-sm font-normal">ZP</span>
              </motion.p>
            </div>
          </div>
        </div>
      </motion.section>

      {/* MAIN GAME + ACCESSORY SHOP GRID */}
      <section className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        {/* Left: Interactive Capybara Stage */}
        <div className="lg:col-span-7 space-y-5">
          <div className="relative overflow-hidden rounded-[2.5rem] editorial-card p-6 sm:p-8">
            {/* Top Game Stats Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-espresso/10 pb-4">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4 text-gold-deep" />
                <span className="text-xs font-semibold uppercase tracking-wider text-espresso">
                  {zenRank}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-cocoa">
                <span className="rounded-full bg-sand px-3 py-1 font-medium text-espresso">
                  Tumpukan: <strong>{yuzuStack}/10</strong>
                </span>
                <span className="rounded-full bg-matcha/15 px-3 py-1 font-medium text-matcha-deep">
                  Aksesori: <strong>{unlockedCount}/4</strong>
                </span>
              </div>
            </div>

            {/* Interactive Capybara Display & Particles */}
            <div className="relative my-5 flex min-h-[340px] sm:min-h-[370px] flex-col items-center justify-end rounded-[2rem] border border-espresso/10 bg-gradient-to-b from-[#FAF7F2] via-[#F4ECE0] to-[#EAE0CF] p-5 overflow-hidden">
              {/* Particle Burst Layer */}
              <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
                <AnimatePresence>
                  {particles.map((particle) => (
                    <motion.div
                      key={particle.id}
                      initial={{
                        opacity: 1,
                        x: `${particle.x}%`,
                        y: `${particle.y}%`,
                        scale: 0.6,
                      }}
                      animate={{
                        opacity: 0,
                        x: `calc(${particle.x}% + ${particle.dx}px)`,
                        y: `calc(${particle.y}% + ${particle.dy}px)`,
                        scale: 1.25,
                        rotate: particle.kind === "leaf" ? 48 : -28,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.85, ease: "easeOut" }}
                      style={{ left: 0, top: 0 }}
                      className="absolute flex items-center gap-1"
                    >
                      {particle.pointsLabel ? (
                        <span className="rounded-full bg-espresso px-2.5 py-0.5 text-xs font-bold text-gold shadow-md">
                          {particle.pointsLabel} ZP
                        </span>
                      ) : particle.kind === "star" ? (
                        <Star className="h-5 w-5 fill-gold text-gold drop-shadow-sm" />
                      ) : (
                        <Leaf className="h-5 w-5 fill-matcha text-matcha-deep drop-shadow-sm" />
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Clickable Capybara */}
              <motion.div
                onClick={handleStackYuzu}
                whileTap={{ scale: 0.97 }}
                title="Klik capybara untuk menumpuk yuzu!"
                className="relative z-20 w-full max-w-[320px] cursor-pointer"
              >
                <CapybaraIllustration
                  variant="lounge"
                  yuzuStackCount={yuzuStack}
                  accessories={equipped}
                  className="w-full"
                />
              </motion.div>

              <p className="relative z-20 mt-1 text-[11px] uppercase tracking-[0.2em] text-cocoa/80">
                Ketuk Capybara atau Tombol di Bawah
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row">
              <motion.button
                type="button"
                onClick={handleStackYuzu}
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.94 }}
                className="group relative flex flex-1 items-center justify-center gap-3 overflow-hidden rounded-full bg-espresso px-6 py-4 text-sm font-semibold text-cream shadow-lg transition-colors hover:bg-matcha-deep"
              >
                <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <Citrus className="h-5 w-5 text-gold" />
                <span>Tumpuk Yuzu (+{10 + Math.floor(yuzuStack / 3) * 2} ZP)</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={handleHarvestTower}
                disabled={yuzuStack < 3}
                whileTap={yuzuStack >= 3 ? { scale: 0.95 } : undefined}
                className={`inline-flex items-center justify-center gap-2 rounded-full border px-5 py-4 text-xs sm:text-sm font-semibold transition-all ${
                  yuzuStack >= 3
                    ? "border-gold/60 bg-gold/20 text-espresso hover:bg-gold/35"
                    : "cursor-not-allowed border-espresso/10 bg-sand/50 text-cocoa/50"
                }`}
              >
                <Sparkles className="h-4 w-4 text-gold-deep" />
                <span>Panen Menara (+{yuzuStack * 12} ZP)</span>
              </motion.button>
            </div>

            {/* Toast feedback */}
            <AnimatePresence mode="wait">
              {statusToast && (
                <motion.p
                  key={statusToast}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="mt-4 rounded-xl border border-matcha/25 bg-matcha/10 px-4 py-2.5 text-center text-xs font-medium text-matcha-deep"
                >
                  {statusToast}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right: Accessory Boutique */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-[2.2rem] editorial-card p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between border-b border-espresso/10 pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
                  Toko Aksesori
                </p>
                <h2 className="mt-1 font-serif text-2xl font-semibold text-espresso">
                  Butik Sanctuary
                </h2>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sand text-espresso">
                <ShoppingBag className="h-5 w-5 text-matcha-deep" />
              </span>
            </div>

            <p className="text-xs leading-relaxed text-cocoa">
              Tukarkan Zen Points untuk membuka aksesori eksklusif. Setiap item
              yang dipasang langsung muncul di tubuh capybara dengan animasi
              halus.
            </p>

            <div className="space-y-3">
              {SHOP_ACCESSORIES.map((item) => {
                const isUnlocked = unlocked[item.id];
                const isEquipped = Boolean(equipped[item.id]);
                const canAfford = zenPoints >= item.cost;
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.id}
                    layout
                    className={`flex items-center justify-between gap-3 rounded-2xl border p-4 transition-colors ${
                      isEquipped
                        ? "border-gold/55 bg-gradient-to-r from-[#FFFDF9] to-[#F3E9D4]"
                        : "border-espresso/10 bg-[#FFFDF9]/85"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isEquipped
                            ? "bg-espresso text-gold"
                            : isUnlocked
                              ? "bg-matcha/20 text-matcha-deep"
                              : "bg-sand text-cocoa"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="truncate text-sm font-semibold text-espresso">
                            {item.name}
                          </p>
                        </div>
                        <p className="text-xs text-cocoa line-clamp-1">
                          {item.subtitle}
                        </p>
                        <span className="mt-1 inline-block text-[10px] font-semibold uppercase tracking-wider text-gold-deep">
                          {isUnlocked ? item.tag : `${item.cost} Zen Points`}
                        </span>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.94 }}
                      onClick={() => handleAccessoryAction(item)}
                      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                        isEquipped
                          ? "bg-matcha-deep text-cream hover:bg-espresso"
                          : isUnlocked
                            ? "border border-espresso/20 bg-cream text-espresso hover:bg-espresso hover:text-cream"
                            : canAfford
                              ? "bg-espresso text-cream hover:bg-gold-deep"
                              : "border border-espresso/12 bg-sand/70 text-cocoa/70"
                      }`}
                    >
                      {isEquipped ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Terpasang</span>
                        </>
                      ) : isUnlocked ? (
                        <span>Pasang</span>
                      ) : (
                        <>
                          <Lock className="h-3.5 w-3.5" />
                          <span>Buka</span>
                        </>
                      )}
                    </motion.button>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-2 border-t border-espresso/10 flex items-center justify-between text-xs text-cocoa">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 font-semibold text-espresso hover:text-matcha-deep"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Kembali ke Beranda</span>
              </Link>
              <Link
                href="/spa"
                className="font-semibold text-gold-deep hover:text-espresso"
              >
                Ke Onsen Spa →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
