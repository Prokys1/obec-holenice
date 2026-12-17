import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/roboto/latin-ext-400.css";
import "@fontsource/roboto/latin-400.css";
import "@fontsource/roboto/latin-ext-500.css";
import "@fontsource/roboto/latin-500.css";
import "@fontsource/roboto/latin-ext-700.css";
import "@fontsource/roboto/latin-700.css";
import "./globals.css";
import Hlavicka from "@/components/Hlavicka";
import Paticka from "@/components/Paticka";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    default: "Obec Holenice – oficiální stránky obce",
    template: "%s – Obec Holenice",
  },
  description:
    "Oficiální stránky obce Holenice – úřední deska, aktuality, kontakty na obecní úřad a informace pro občany.",
  icons: { icon: "/znak_holenice.png" },
};

type Vlastnosti = { children: ReactNode };

export default function KorenovyLayout({ children }: Vlastnosti) {
  return (
    <html lang="cs">
      <body>
        <a className="preskocit" href="#obsah">
          Přejít na obsah
        </a>
        <Hlavicka />
        <main id="obsah" tabIndex={-1}>
          {children}
        </main>
        <Paticka />
      </body>
    </html>
  );
}
