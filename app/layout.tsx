import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import ScrollToTop from "@/components/layout/ScrollToTop";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL = "https://loeilorg.emmanuelagbotoedo.com";

export const metadata: Metadata = {
  // À remplacer par le domaine final (ex. https://loeilorg.com) lors de la mise en ligne officielle
  metadataBase: new URL(SITE_URL),
  // Empêche l'indexation Google de la maquette de présentation (à retirer pour la mise en prod finale)
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  title: {
    default: "L’Œil Org — Beauté & événementiel à Cotonou",
    template: "%s | L’Œil Org Cotonou",
  },
  description:
    "Institut de beauté et agence d’ingénierie événementielle à Cotonou (Gbèdjromèdé). Mariages, dots royales, scénographie, maquillage et soins d’exception.",
  openGraph: {
    url: SITE_URL,
    title: "L’Œil Org — Beauté & événementiel à Cotonou",
    description:
      "L’unique regard pour la magie de vos événements : mariages, dots royales, scénographies et institut de beauté à Cotonou.",
    locale: "fr_BJ",
    type: "website",
    siteName: "L’Œil Org",
    images: [
      {
        url: "/images/hero-mariage.jpg",
        width: 1376,
        height: 768,
        type: "image/jpeg",
        alt: "L’Œil Org — Mariages d’exception et Institut de Beauté à Cotonou",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "L’Œil Org — Beauté & événementiel à Cotonou",
    description:
      "L’unique regard pour la magie de vos événements : mariages, dots royales, scénographies et institut de beauté à Cotonou.",
    images: ["/images/hero-mariage.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <body>
        <ScrollToTop />
        {children}
      </body>
    </html>
  );
}
