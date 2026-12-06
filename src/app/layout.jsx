
import "./globals.css";

import {
  Cormorant_Garamond,
  Inter,
  Noto_Serif_Devanagari,
} from "next/font/google";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const notoHindi = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-hindi",
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: {
    default: "Ritesh Mali | Mai Shayar Hun - Hindi & Urdu Poet",
    template: "%s | Ritesh Mali - Mai Shayar Hun",
  },
  description:
    "Official website of Ritesh Mali, known as Mai Shayar Hun. Explore original Hindi, Urdu and Hinglish poetry, romantic shayari, ishq, mohabbat and heartfelt words.",
  keywords: [
    "Ritesh Mali",
    "Ritesh Mali Poet",
    "Ritesh Mali Shayari",
    "Mai Shayar Hun",
    "Hindi Shayari",
    "Urdu Shayari",
    "Hinglish Poetry",
    "Romantic Shayari",
  ],
  authors: [{ name: "Ritesh Mali" }],
  creator: "Ritesh Mali",
  openGraph: {
    title: "Ritesh Mali | Mai Shayar Hun",
    description:
      "Kuch alfaaz, kuch khwaab aur kuch ankahi baatein.",
    type: "website",
    locale: "hi_IN",
    siteName: "Mai Shayar Hun",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ritesh Mali | Mai Shayar Hun",
    description: "Official poetry website of Ritesh Mali.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ritesh Mali",
  alternateName: "Mai Shayar Hun",
  jobTitle: "Poet and Content Creator",
  description:
    "Hindi, Urdu and Hinglish poetry writer sharing original expressions of love, emotions and life.",
  sameAs: [
    "https://www.instagram.com/maishayarhun._/",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi" className={`${cormorant.variable} ${inter.variable} ${notoHindi.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
          }}
        />

        <Header />

        <main>{children}</main>

        <Footer />
      </body>
    </html>
  );
}
