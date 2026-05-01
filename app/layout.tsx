import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ATTT — Agence Technique des Transport Terrestre",
  description: "Prenez rendez-vous en ligne pour votre visite technique.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
