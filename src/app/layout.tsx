import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const siteTitle = "Les 4 sens — Restaurant à Alençon";
const siteDescription = "Démonstration indépendante et non officielle de site vitrine pour Les 4 sens, restaurant situé au 25 rue Cazault à Alençon.";

export const metadata: Metadata = {
  title: { default: siteTitle, template: "%s | Les 4 sens" },
  description: siteDescription,
  applicationName: "Les 4 sens — démonstration indépendante",
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: "Les 4 sens — démonstration indépendante",
    locale: "fr_FR",
    type: "website",
  },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><div className="demo-banner">DÉMONSTRATION INDÉPENDANTE · SITE NON OFFICIEL</div><Header/><main>{children}</main><Footer/></body></html>;
}
