import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "Les 4 sens — Alençon", template: "%s | Les 4 sens" },
  description: "Démonstration indépendante de site vitrine pour le restaurant Les 4 sens à Alençon.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body><div className="demo-banner">DÉMONSTRATION INDÉPENDANTE · SITE NON OFFICIEL</div><Header/><main>{children}</main><Footer/></body></html>;
}
