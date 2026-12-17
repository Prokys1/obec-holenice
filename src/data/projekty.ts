export interface Projekt {
  nazev: string;
  obdobi: string;
  popis: string;
  celkoveNaklady?: string;
  dotace: string;
  foto?: string;
}

export const projekty: Projekt[] = [
  {
    nazev: "Lokální úpravy místních komunikací",
    obdobi: "2026",
    popis: "Úpravy místních komunikací v obci.",
    celkoveNaklady: "575 355 Kč",
    dotace: "285 000 Kč",
  },
  {
    nazev: "Obnova prostoru pro kulturní zázemí obce Holenice",
    obdobi: "2025–2026",
    popis: "Obnova prostoru, který slouží jako kulturní zázemí obce.",
    dotace: "163 000 Kč",
    foto: "/obrazky/obnova-kulturniho-zazemi.webp",
  },
  {
    nazev: "Výměna oken v objektu obecního úřadu",
    obdobi: "2025",
    popis: "Předmětem projektu byla výměna 26 oken v budově obecního úřadu Holenice.",
    celkoveNaklady: "690 479 Kč",
    dotace: "345 240 Kč",
    foto: "/obrazky/vymena-oken.webp",
  },
  {
    nazev: "Výsadba aleje v Holenicích",
    obdobi: "2020–2021",
    popis: "Výsadba 47 vysokokmenů ovocných stromů podél staré cesty na p. p. č. 824 v k. ú. Holenice. Dotační program 8.2 Podpora ochrany přírody a krajiny.",
    celkoveNaklady: "97 191 Kč",
    dotace: "48 182 Kč",
  },
  {
    nazev: "Oprava mostu v obci Holenice",
    obdobi: "2019",
    popis: "Oprava mostu přes přítok Boučnice z Programu obnovy venkova Libereckého kraje.",
    celkoveNaklady: "více než 350 000 Kč",
    dotace: "150 000 Kč",
  },
];
