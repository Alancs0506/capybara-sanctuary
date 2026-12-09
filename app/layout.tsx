import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Capybara Sanctuary — Cozy Luxury & Modern Editorial",
    template: "%s | Capybara Sanctuary",
  },
  description:
    "Suaka ketenangan modern yang merayakan filosofi hidup capybara melalui onsen yuzu interaktif, Capypedia editorial, dan Zen Lounge.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${playfair.variable} ${jakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-espresso font-sans">
        <Navbar />
        <main className="flex-1 pt-24 sm:pt-28">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
