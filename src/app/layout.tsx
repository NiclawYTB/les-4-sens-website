import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Les 4 sens — Alençon | Démonstration",
    template: "%s | Les 4 sens — Alençon",
  },
  description:
    "Démonstration indépendante de site vitrine pour le restaurant Les 4 sens, situé rue Cazault à Alençon.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  openGraph: {
    title: "Les 4 sens — Alençon | Démonstration",
    description:
      "Proposition de site vitrine indépendante pour un restaurant à Alençon.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body>
        <a className="skip-link" href="#main-content">Aller au contenu</a>
        <div className="demo-banner">
          DÉMONSTRATION INDÉPENDANTE · SITE NON OFFICIEL
        </div>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
