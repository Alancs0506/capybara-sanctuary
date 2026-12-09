"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  Sparkles,
  Heart,
  Citrus,
  Waves,
  Sun,
  ShieldCheck,
  X,
  ArrowRight,
  RotateCcw,
  Award,
  Check,
} from "lucide-react";

type CategoryType = "Semua" | "Kepribadian" | "Sosial & Alam" | "Kemampuan Unik";

interface CapyEntry {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<CategoryType, "Semua">;
  icon: typeof Sparkles;
  badge: string;
  summary: string;
  deepDive: string;
  scientificFact: string;
  quote: string;
  metrics: { label: string; value: string }[];
}

const CAPY_ENTRIES: CapyEntry[] = [
  {
    id: "zen-master",
    title: "The Zen Master",
    subtitle: "Arketipe Ketenangan Mutlak",
    category: "Kepribadian",
    icon: Sparkles,
    badge: "Ketenangan 99%",
    summary:
      "Detak jantung stabil dan ekspresi datar penuh wibawa menjadikan capybara simbol ketenangan di tengah kekacauan.",
    deepDive:
      "Ketika hewan lain panik oleh suara mendadak, capybara lebih sering memilih untuk menimbang situasi dengan mata setengah terpejam. Ketidakreaktifan emosional ini bukanlah kemalasan, melainkan efisiensi energi tingkat tinggi yang menjaga harmoni kawanan.",
    scientificFact:
      "Capybara dapat beristirahat dengan mata setengah terbuka di dekat air dangkal sambil tetap waspada melalui pendengaran lembutnya.",
    quote: "Tergesa-gesa adalah ilusi; sungai selalu sampai ke laut pada waktunya.",
    metrics: [
      { label: "Indeks Sabar", value: "10 / 10" },
      { label: "Durasi Relaksasi", value: "6 Jam/Hari" },
      { label: "Aura Damai", value: "Tak Terukur" },
    ],
  },
  {
    id: "friend-all",
    title: "Friend to All Creatures",
    subtitle: "Diplomat Lintas Spesies",
    category: "Sosial & Alam",
    icon: Heart,
    badge: "Sosial Tinggi",
    summary:
      "Dari burung kecil, bebek, monyet, hingga buaya yang sedang kenyang—semua merasa nyaman bertengger di dekatnya.",
    deepDive:
      "Bahasa tubuh capybara yang tidak mengancam dan postur tubuhnya yang membumi memicu rasa aman bagi spesies lain. Burung sering hinggap di punggung mereka untuk mencari serangga kecil sembari menikmati perjalanan gratis melintasi rawa.",
    scientificFact:
      "Di alam liar, capybara hidup dalam kelompok sosial beranggotakan 10 hingga 20 individu yang saling menjaga anak-anak mereka.",
    quote: "Kehadiran yang lembut lebih kuat daripada teriakan paling lantang.",
    metrics: [
      { label: "Lingkar Sahabat", value: "Semua Spesies" },
      { label: "Ukuran Kawanan", value: "10–20 Ekor" },
      { label: "Konflik Harian", value: "0.01%" },
    ],
  },
  {
    id: "yuzu-connoisseur",
    title: "Yuzu Connoisseur",
    subtitle: "Pencinta Ritual Musim Dingin",
    category: "Kepribadian",
    icon: Citrus,
    badge: "Kurator Onsen",
    summary:
      "Penikmat sejati pemandian air panas bertabur jeruk yuzu, sering kali menyeimbangkan buah keemasan itu di atas kepalanya.",
    deepDive:
      "Tradisi onsen yuzu bagi capybara dimulai di Izu Shaboten Zoo pada 1982 ketika penjaga kebun binatang melihat mereka menyukai air hangat sisa pembersihan. Sejak itu, berendam bersama yuzu menjadi ritual tahunan paling ikonik di Jepang.",
    scientificFact:
      "Minyak atsiri alami dari kulit buah yuzu membantu melembapkan kulit dan menghangatkan tubuh capybara selama musim dingin.",
    quote: "Satu jeruk yuzu di kepala adalah mahkota bagi jiwa yang puas.",
    metrics: [
      { label: "Keseimbangan", value: "Sangat Stabil" },
      { label: "Suhu Favorit", value: "40°C – 42°C" },
      { label: "Aroma Pilihan", value: "Yuzu Segar" },
    ],
  },
  {
    id: "aquatic-grace",
    title: "Aquatic Grace",
    subtitle: "Perenang Elegan Semiaquatik",
    category: "Kemampuan Unik",
    icon: Waves,
    badge: "5 Menit Menyelam",
    summary:
      "Di balik tubuh tambunnya yang menggemaskan, capybara adalah perenang cepat dengan kaki berselaput yang lincah.",
    deepDive:
      "Mata, telinga, dan lubang hidung capybara terletak tinggi di bagian atas kepala—desain evolusioner brilian yang memungkinkan mereka tetap melihat dan bernapas sementara hampir seluruh tubuh tersembunyi di bawah permukaan air.",
    scientificFact:
      "Capybara mampu menahan napas di bawah air hingga 5 menit penuh dan bahkan dapat tertidur ringan dengan sebagian tubuh terendam.",
    quote: "Air bukan rintangan; ia adalah pelukan yang menopang bobot dunia.",
    metrics: [
      { label: "Tahan Napas", value: "Hingga 5 Menit" },
      { label: "Kecepatan Lari", value: "35 km/jam" },
      { label: "Desain Kaki", value: "Semi-Selaput" },
    ],
  },
  {
    id: "twilight-grazer",
    title: "Twilight Grazer",
    subtitle: "Penjelajah Senja & Fajar",
    category: "Sosial & Alam",
    icon: Sun,
    badge: "Ritme Krepuskular",
    summary:
      "Aktif merumput saat cahaya keemasan senja dan embun pagi, menghindari terik siang dengan tidur siang panjang.",
    deepDive:
      "Sebagai hewan krepuskular, capybara mengatur ritme hidupnya selaras dengan suhu alam. Tengah hari mereka dedikasikan untuk berendam di lumpur sejuk atau berteduh di bawah kanopi pepohonan.",
    scientificFact:
      "Seekor capybara dewasa mengonsumsi sekitar 3 hingga 3,5 kilogram rumput segar dan tumbuhan air setiap hari.",
    quote: "Bekerja secukupnya di jam sejuk, beristirahat penuh di jam terik.",
    metrics: [
      { label: "Waktu Puncak", value: "Fajar & Senja" },
      { label: "Menu Harian", value: "3.5 kg Hijauan" },
      { label: "Tidur Siang", value: "Wajib" },
    ],
  },
  {
    id: "vocal-harmony",
    title: "Acoustic Harmonist",
    subtitle: "Bahasa Bisikan & Purr Lembut",
    category: "Kemampuan Unik",
    icon: ShieldCheck,
    badge: "7 Jenis Suara",
    summary:
      "Berkomunikasi melalui dengungan lembut, klik pelan, dan siulan kecil untuk menjaga keharmonisan seluruh anggota kawanan.",
    deepDive:
      "Alih-alih bersuara keras tanpa perlu, capybara memiliki perbendaharaan suara halus: mulai dari purr rendah tanda rasa puas saat dibelai hingga siulan pendek saat memberi sinyal keberadaan kawanan.",
    scientificFact:
      "Sebagai hewan pengerat terbesar di dunia (Hydrochoerus hydrochaeris), berat tubuhnya dapat mencapai 35–66 kg namun suaranya tetap lembut.",
    quote: "Suara paling menenangkan adalah bisikan yang menandakan semua baik-baik saja.",
    metrics: [
      { label: "Klasifikasi", value: "Rodentia Terbesar" },
      { label: "Bobot Dewasa", value: "35–66 kg" },
      { label: "Nada Utama", value: "Purr & Klik" },
    ],
  },
];

const CATEGORIES: CategoryType[] = [
  "Semua",
  "Kepribadian",
  "Sosial & Alam",
  "Kemampuan Unik",
];

interface QuizQuestion {
  id: number;
  question: string;
  options: { label: string; detail: string; score: number }[];
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Ketika akhir pekan tiba tanpa agenda wajib, apa pilihan terbaikmu?",
    options: [
      {
        label: "Berendam air hangat atau menyeduh teh sambil menatap jendela",
        detail: "Prioritas mutlak adalah memulihkan ketenangan batin.",
        score: 35,
      },
      {
        label: "Mengajak teman-teman berkumpul santai di taman tanpa topik berat",
        detail: "Kebersamaan hangat tanpa tekanan.",
        score: 28,
      },
      {
        label: "Menuntaskan daftar tugas produktif dengan jadwal terstruktur",
        detail: "Fokus pada pencapaian dan ritme cepat.",
        score: 14,
      },
    ],
  },
  {
    id: 2,
    question: "Bagaimana reaksimu saat berada di tengah ruangan yang sangat ramai?",
    options: [
      {
        label: "Tetap kalem di pojok nyaman dan membuat orang lain ikut rileks",
        detail: "Menjadi jangkar ketenangan di tengah keramaian.",
        score: 35,
      },
      {
        label: "Menyapa berbagai kalangan dengan ramah lalu menikmati suasana",
        detail: "Mudah akrab dengan siapa saja.",
        score: 28,
      },
      {
        label: "Mencari cara tercepat untuk menyelesaikan urusan lalu pulang",
        detail: "Efisien dan terarah.",
        score: 16,
      },
    ],
  },
  {
    id: 3,
    question: "Jika sebutir jeruk yuzu diletakkan di atas kepalamu saat ini, kamu akan...",
    options: [
      {
        label: "Membiarkannya seimbang sempurna tanpa berkedip sedikit pun",
        detail: "Keseimbangan batin tingkat Grandmaster.",
        score: 30,
      },
      {
        label: "Tersenyum santai dan menjadikannya momen foto estetik",
        detail: "Menikmati hal kecil dengan gaya.",
        score: 24,
      },
      {
        label: "Langsung mengambilnya dan menjadikannya minuman segar",
        detail: "Praktis dan berorientasi aksi.",
        score: 15,
      },
    ],
  },
];

export default function CapypediaPage() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryType>("Semua");
  const [activeEntry, setActiveEntry] = useState<CapyEntry | null>(null);

  // Quiz states
  const [quizStep, setQuizStep] = useState(0);
  const [quizScores, setQuizScores] = useState<number[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);

  const filteredEntries =
    selectedCategory === "Semua"
      ? CAPY_ENTRIES
      : CAPY_ENTRIES.filter((entry) => entry.category === selectedCategory);

  const handleAnswer = (score: number) => {
    const nextScores = [...quizScores, score];
    setQuizScores(nextScores);
    if (quizStep < QUIZ_QUESTIONS.length - 1) {
      setQuizStep((prev) => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizScores([]);
    setQuizFinished(false);
  };

  const totalScore = quizScores.reduce((acc, s) => acc + s, 0);

  const getQuizResult = (score: number) => {
    if (score >= 88) {
      return {
        archetype: "Grandmaster Onsen Yuzu",
        badge: "Kemiripan 96% — Jiwa Capybara Sejati",
        description:
          "Selamat! Kamu memiliki ketenangan batin langka. Kehadiranmu menenteramkan lingkungan sekitar, dan kamu memahami betul bahwa hidup mewah adalah hidup yang dinikmati perlahan.",
      };
    }
    if (score >= 66) {
      return {
        archetype: "Diplomat Rawa Harmonis",
        badge: "Kemiripan 82% — Sahabat Semua Makhluk",
        description:
          "Kamu hangat, mudah diterima berbagai tipe kepribadian, dan pandai menjaga keseimbangan antara rutinitas serta momen santai bersama orang terdekat.",
      };
    }
    return {
      archetype: "Penjelajah yang Membutuhkan Onsen",
      badge: "Kemiripan 61% — Calon Penikmat Slow Living",
      description:
        "Energi dan semangat produktifmu luar biasa! Namun jangan lupa memberi izin pada diri sendiri untuk sesekali berdiam diri dan menumpuk yuzu di Zen Lounge.",
    };
  };

  const resultProfile = getQuizResult(totalScore);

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
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
              <BookOpen className="h-3.5 w-3.5" />
              <span>Capypedia Editorial</span>
            </span>
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-espresso sm:text-5xl">
              Arsip Kepribadian &amp;{" "}
              <span className="italic font-normal text-matcha-deep">
                Fakta Capybara
              </span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-cocoa">
              Saring kategori di bawah ini untuk melihat pergeseran tata letak
              katalog, klik kartu untuk membaca risalah mendalam, lalu uji
              kemiripan jiwamu lewat kuis di bagian bawah.
            </p>
          </div>

          <div className="text-xs text-cocoa">
            Menampilkan{" "}
            <strong className="font-semibold text-espresso">
              {filteredEntries.length}
            </strong>{" "}
            dari {CAPY_ENTRIES.length} arsip kurasi
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-7 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`relative rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-cream"
                    : "border border-espresso/12 bg-[#FFFDF9]/80 text-cocoa hover:text-espresso"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="capypedia-filter-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-full bg-espresso shadow-sm"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </motion.section>

      {/* CATALOG GRID WITH AUTOMATIC LAYOUT TRANSITION */}
      <section className="py-10">
        <motion.div
          layout
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredEntries.map((entry) => {
              const Icon = entry.icon;
              return (
                <motion.article
                  key={entry.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{
                    layout: { type: "spring", stiffness: 300, damping: 28 },
                    duration: 0.3,
                  }}
                  whileHover={{ y: -5 }}
                  onClick={() => setActiveEntry(entry)}
                  className="group cursor-pointer flex flex-col justify-between rounded-[2rem] editorial-card p-7 transition-shadow hover:border-gold/45 hover:shadow-[0_26px_55px_-20px_rgba(44,34,30,0.18)]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full border border-matcha/30 bg-matcha/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-matcha-deep">
                        {entry.category}
                      </span>
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sand text-espresso transition-colors group-hover:bg-espresso group-hover:text-gold">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>

                    <div>
                      <p className="text-[11px] uppercase tracking-[0.18em] text-gold-deep">
                        {entry.subtitle}
                      </p>
                      <h2 className="mt-1 font-serif text-2xl font-semibold text-espresso">
                        {entry.title}
                      </h2>
                    </div>

                    <p className="text-sm leading-relaxed text-cocoa">
                      {entry.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-espresso/10 pt-4 text-xs">
                    <span className="font-medium text-espresso/80">
                      {entry.badge}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-matcha-deep group-hover:text-espresso">
                      <span>Baca Detail</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* INTERACTIVE QUIZ SECTION */}
      <section className="mt-8 rounded-[2.5rem] border border-espresso/12 bg-gradient-to-br from-[#FFFDF9] via-[#F7F1E7] to-[#EDF2EE] p-6 sm:p-10 lg:p-12 shadow-[0_26px_65px_-25px_rgba(44,34,30,0.16)]">
        <div className="mx-auto max-w-3xl">
          <div className="text-center space-y-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-cream px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-gold-deep">
              <Award className="h-3.5 w-3.5" />
              <span>Kuis Kepribadian Sanctuary</span>
            </span>
            <h2 className="font-serif text-3xl font-semibold text-espresso sm:text-4xl">
              Seberapa Mirip Kamu dengan Capybara?
            </h2>
            <p className="text-sm text-cocoa">
              Jawab 3 pertanyaan singkat berikut untuk mengetahui arketipe
              ketenanganmu.
            </p>
          </div>

          <div className="mt-8">
            <AnimatePresence mode="wait">
              {!quizFinished ? (
                <motion.div
                  key={`question-${quizStep}`}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-3xl border border-espresso/10 bg-[#FAF7F2]/95 p-6 sm:p-8 shadow-sm"
                >
                  {/* Progress indicator */}
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <span className="text-xs font-semibold uppercase tracking-widest text-matcha-deep">
                      Pertanyaan {quizStep + 1} dari {QUIZ_QUESTIONS.length}
                    </span>
                    <div className="flex gap-1.5">
                      {QUIZ_QUESTIONS.map((q, idx) => (
                        <span
                          key={q.id}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            idx <= quizStep
                              ? "w-8 bg-gold"
                              : "w-3 bg-espresso/15"
                          }`}
                        />
                      ))}
                    </div>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-semibold text-espresso leading-snug">
                    {QUIZ_QUESTIONS[quizStep].question}
                  </h3>

                  <div className="mt-6 grid grid-cols-1 gap-3">
                    {QUIZ_QUESTIONS[quizStep].options.map((option) => (
                      <motion.button
                        key={option.label}
                        type="button"
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleAnswer(option.score)}
                        className="group flex items-start justify-between gap-4 rounded-2xl border border-espresso/12 bg-[#FFFDF9] p-4 text-left transition-all hover:border-gold/60 hover:bg-sand/70"
                      >
                        <div>
                          <p className="text-sm sm:text-base font-semibold text-espresso group-hover:text-matcha-deep">
                            {option.label}
                          </p>
                          <p className="mt-0.5 text-xs text-cocoa">
                            {option.detail}
                          </p>
                        </div>
                        <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-espresso/15 text-espresso/40 transition-colors group-hover:border-matcha group-hover:bg-matcha group-hover:text-cream">
                          <Check className="h-3.5 w-3.5" />
                        </span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="quiz-result"
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="relative overflow-hidden rounded-3xl border-2 border-gold/45 bg-gradient-to-br from-[#FFFDF9] to-[#F3EBD9] p-7 sm:p-9 text-center shadow-lg"
                >
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-matcha/15 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-matcha-deep">
                    <Sparkles className="h-3.5 w-3.5 text-gold-deep" />
                    {resultProfile.badge}
                  </span>

                  <h3 className="mt-4 font-serif text-3xl sm:text-4xl font-semibold text-espresso">
                    {resultProfile.archetype}
                  </h3>

                  <p className="mt-2 font-serif text-lg italic text-gold-deep">
                    Skor Ketenangan: {totalScore} / 100
                  </p>

                  <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-cocoa">
                    {resultProfile.description}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={resetQuiz}
                      className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-cream px-5 py-3 text-xs sm:text-sm font-semibold text-espresso hover:bg-sand"
                    >
                      <RotateCcw className="h-4 w-4" />
                      <span>Ulangi Kuis</span>
                    </motion.button>

                    <motion.div whileTap={{ scale: 0.95 }}>
                      <Link
                        href="/game"
                        className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-xs sm:text-sm font-semibold text-cream shadow-md hover:bg-matcha-deep"
                      >
                        <span>Lanjut ke Zen Lounge</span>
                        <ArrowRight className="h-4 w-4 text-gold" />
                      </Link>
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* DETAIL MODAL */}
      <AnimatePresence>
        {activeEntry && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveEntry(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/50 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-[2.2rem] border border-gold/35 bg-[#FAF7F2] p-7 sm:p-9 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveEntry(null)}
                aria-label="Tutup modal detail"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-espresso/12 bg-sand text-cocoa hover:text-espresso"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="space-y-5">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-matcha/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-matcha-deep">
                    {activeEntry.category}
                  </span>
                  <span className="text-xs font-medium text-gold-deep">
                    {activeEntry.subtitle}
                  </span>
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl font-semibold text-espresso">
                  {activeEntry.title}
                </h3>

                <blockquote className="rounded-2xl border-l-4 border-gold bg-sand/70 px-5 py-4 font-serif text-lg italic text-espresso">
                  &ldquo;{activeEntry.quote}&rdquo;
                </blockquote>

                <p className="text-sm sm:text-base leading-relaxed text-cocoa">
                  {activeEntry.deepDive}
                </p>

                <div className="rounded-2xl border border-matcha/25 bg-[#EBF2ED]/70 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-matcha-deep">
                    Catatan Alam &amp; Fakta Ilmiah
                  </p>
                  <p className="mt-1 text-sm text-espresso/90">
                    {activeEntry.scientificFact}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-2">
                  {activeEntry.metrics.map((m) => (
                    <div
                      key={m.label}
                      className="rounded-2xl border border-espresso/10 bg-[#FFFDF9] p-3.5 text-center"
                    >
                      <p className="text-[11px] uppercase tracking-wider text-cocoa">
                        {m.label}
                      </p>
                      <p className="mt-1 font-serif text-base font-semibold text-espresso">
                        {m.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
