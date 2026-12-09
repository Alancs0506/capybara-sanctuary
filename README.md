# Capybara Sanctuary

**Capybara Sanctuary** adalah website interaktif bertema capybara yang dirancang dengan pendekatan **"Cozy Luxury & Modern Editorial"**. Proyek ini merayakan filosofi *slow living*—menghadirkan perpaduan tipografi editorial klasik, palet warna hangat yang menenangkan, animasi halus, serta pengalaman interaktif lintas halaman.

---

## Konsep Desain & Sistem Visual

- **Palet Warna Editorial:**
  - Krem Tulang Hangat (`#FAF7F2`) sebagai latar utama yang lapang dan tenang
  - Cokelat Espresso (`#2C221E`) untuk kontras teks yang elegan dan tajam
  - Hijau Matcha Lembut (`#6B8E78`) sebagai aksen botani yang menyejukkan
  - Emas Lembut (`#C5A059`) untuk aksen kemewahan yang halus
- **Tipografi:** Perpaduan **Playfair Display** untuk judul bernuansa majalah editorial dan **Plus Jakarta Sans** untuk teks isi serta elemen antarmuka.
- **Navigasi Global:** Navbar *glassmorphism* melayang (`backdrop-blur-md`) dengan indikator aktif berpindah mulus (`layoutId`) dan menu responsif mobile, dilengkapi footer editorial dengan tombol kembali ke atas.

---

## Fitur Utama

### 1. Beranda Editorial (`/`)
- **Hero Section:** Animasi teks masuk bertahap (*staggered reveal*), kartu ilustrasi vektor capybara yang mengambang lembut, serta tombol ajakan interaktif dengan efek kilau saat diarahkan.
- **Filosofi *The Art of Doing Nothing*:** Tiga pilar ketenangan interaktif yang muncul halus saat halaman digulir (*scroll-triggered*).
- **Hub Eksplorasi:** Tiga kartu pratinjau dengan efek kemiringan 3D ringan (*pointer-tracked tilt*) yang menghubungkan langsung ke Onsen Spa, Capypedia, dan Zen Lounge.

### 2. Onsen & Yuzu Spa (`/spa`)
- **Simulator *Custom Yuzu Onsen*:** Tambahkan atau lepas elemen relaksasi ke kolam pemandian (Buah Yuzu Segar, Kelopak Sakura, Daun Bambu, dan Musik Lo-fi berbasis Web Audio API).
- **Visual Kolam Interaktif:** Kolam air hangat dengan gelembung dan uap yang naik perlahan, perubahan warna aura kolam secara dinamis, serta **Zen Meter** (0–100%).
- **Paket Spa Eksklusif:** Tiga pilihan paket perawatan mewah lengkap dengan modal konfirmasi reservasi beranimasi.

### 3. Capypedia & Kuis Kepribadian (`/ensiklopedia`)
- **Katalog Arketipe & Fakta Capybara:** Grid kartu interaktif (*The Zen Master*, *Friend to All Creatures*, *Yuzu Connoisseur*, *Aquatic Grace*, *Twilight Grazer*, *Acoustic Harmonist*) dengan filter kategori beranimasi pergeseran tata letak otomatis.
- **Modal Risalah Detail:** Pop-up detail mendalam berisi kutipan filosofi, catatan ilmiah, dan metrik karakter.
- **Kuis Interaktif:** Kuis 3 pertanyaan *"Seberapa Mirip Kamu dengan Capybara?"* dengan perhitungan skor otomatis dan rekomendasi arketipe.

### 4. Zen Lounge & Mini-Game (`/game`)
- **Yuzu Stack & Zen Clicker:** Tumpuk jeruk yuzu di atas kepala capybara, kumpulkan **Zen Points** dengan efek partikel bintang dan daun emas, serta panen menara yuzu untuk bonus poin.
- **Toko Aksesori (*Butik Sanctuary*):** Tukarkan Zen Points untuk membuka dan memasang aksesori (*Kacamata Hitam Klasik*, *Handuk Onsen Putih*, *Topi Jerami Resort*, dan *Bebek Karet Emas*) yang langsung tampil di ilustrasi capybara.

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router, TypeScript, Turbopack)
- **UI & Styling:** [React 19](https://react.dev/) & [Tailwind CSS v4](https://tailwindcss.com/)
- **Animasi:** [Motion](https://motion.dev/) (`motion/react`)
- **Ikon:** [Lucide React](https://lucide.dev/)

---

## Struktur Proyek

```text
├── app/
│   ├── layout.tsx          # Root layout, konfigurasi font & Navbar/Footer global
│   ├── globals.css         # Token warna, tema Tailwind v4 & gaya editorial
│   ├── page.tsx            # Halaman utama (Hero, Filosofi & Hub Eksplorasi)
│   ├── spa/page.tsx        # Simulator Custom Yuzu Onsen & Paket Spa
│   ├── ensiklopedia/       # Capypedia & Kuis Kepribadian
│   └── game/page.tsx       # Zen Lounge (Yuzu Stack Clicker & Toko Aksesori)
└── components/
    ├── Navbar.tsx          # Navigasi glassmorphism melayang
    ├── Footer.tsx          # Footer editorial & tombol kembali ke atas
    └── CapybaraIllustration.tsx # Ilustrasi SVG capybara dinamis
```

---

## Menjalankan Proyek Secara Lokal

1. **Instal dependensi:**
   ```bash
   npm install
   ```

2. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) pada peramban Anda.

3. **Build produksi & pengecekan kode:**
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

---

Disusun oleh **Alancs0506** — *Master of Stillness*.
