import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata = {
  title: "PCT Groupe 5 – Stratégie Marketing Digital | UVCI 2026",
  description:
    "Projet Collectif Tutoré – Groupe 5 | Université Virtuelle de Côte d'Ivoire. Stratégie de communication digitale pour les commerces de la Rue Professeur Koné Tiémoman, Abobo, Abidjan.",
  keywords: "PCT, UVCI, marketing digital, commerce, Abobo, Abidjan, Côte d'Ivoire",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={geist.className}>{children}</body>
    </html>
  );
}
