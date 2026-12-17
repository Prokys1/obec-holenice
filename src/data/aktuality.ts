import { seraditOdNejnovejsich } from "@/lib/datum";

export interface Fotografie {
  soubor: string;
  popis: string;
}

export interface Aktualita {
  slug: string;
  nazev: string;
  datum: string;
  datumText: string;
  kategorie: "Oznámení" | "Akce" | "Ze zastupitelstva" | "Z obce";
  perex: string;
  perexUvod?: string;
  foto: Fotografie;
  podporaLK?: boolean;
  uvod?: string;
  odstavce?: string[];
  popisFotky?: string;
  galerie?: Fotografie[];
}

export const aktuality: Aktualita[] = [
  {
    slug: "obnova-prostoru-pro-kulturni-zazemi",
    nazev: "Obnova prostoru pro kulturní zázemí obce",
    datum: "2026-01-01",
    datumText: "2025–2026",
    kategorie: "Z obce",
    perex: "Projekt podpořil Liberecký kraj ze svého rozpočtu dotací ve výši 163 000 Kč.",
    perexUvod:
      "V letech 2025–2026 obec Holenice realizovala projekt „Obnova prostoru pro kulturní zázemí obce Holenice“, který byl podpořen z rozpočtu Libereckého kraje dotací ve výši 163 000,- Kč.",
    foto: { soubor: "/obrazky/obnova-kulturniho-zazemi.webp", popis: "Obnovený prostor pro kulturní zázemí obce" },
    podporaLK: true,
  },
  {
    slug: "stavba-silnice-v-holenicich",
    nazev: "Stavba silnice v Holenicích",
    datum: "2025-10-14",
    datumText: "14. 10. 2025",
    kategorie: "Z obce",
    perex: "V říjnu probíhala stavba silnice. Po úpravě podloží byl položen nový asfaltový povrch.",
    foto: { soubor: "/obrazky/stavba-silnice.webp", popis: "Pokládka nového asfaltového povrchu silnice v Holenicích" },
    uvod: "V létě roku 2025 proběhla v Holenicích oprava silnice. Nejprve byla upravena a zpevněna vozovka, poté byl položen nový asfaltový povrch.",
    popisFotky: "Pokládka nového asfaltového povrchu, 14. 10. 2025. Foto: Obec Holenice",
    odstavce: [
      "Práce začaly 23. června opravou opěrné zdi, která trvala zhruba dva měsíce. Následně nastoupila těžká technika, která srovnala a zhutnila povrch, aby nová silnice dlouho vydržela.",
      "Kolem 14. října byl položen nový asfaltový povrch. Během prací byla silnice částečně uzavřena, děkujeme všem za trpělivost.",
      "Nová silnice zlepší bezpečnost a pohodlí jízdy pro obyvatele i návštěvníky obce.",
    ],
    galerie: [
      { soubor: "/obrazky/silnice-uprava-podlozi.webp", popis: "Úprava podloží silnice" },
      { soubor: "/obrazky/silnice-prace.webp", popis: "Práce na silnici" },
      { soubor: "/obrazky/silnice-stavba.webp", popis: "Stavba silnice" },
    ],
  },
  {
    slug: "zabava-v-holenicich",
    nazev: "Zábava v Holenicích",
    datum: "2025-06-28",
    datumText: "28. 6. 2025",
    kategorie: "Akce",
    perex: "Letní večer s hudbou, posezením a občerstvením, který pro občany i přátele obce pořádal SDH Holenice.",
    foto: { soubor: "/obrazky/zabava.webp", popis: "Letní zábava v Holenicích" },
  },
  {
    slug: "oslava-80-vyroci-konce-2-svetove-valky",
    nazev: "Oslava 80. výročí konce 2. sv. války",
    datum: "2025-05-08",
    datumText: "8. 5. 2025",
    kategorie: "Akce",
    perex: "U pomníku padlých jsme si připomněli 80. výročí konce 2. světové války.",
    foto: { soubor: "/obrazky/oslava-80-vyroci.webp", popis: "Setkání u pomníku padlých" },
  },
  {
    slug: "vymena-oken",
    nazev: "Výměna oken",
    datum: "2025-02-03",
    datumText: "3. 2. 2025",
    kategorie: "Z obce",
    perex: "Výměna 26 oken v budově obecního úřadu proběhla s podporou Libereckého kraje.",
    perexUvod:
      "V roce 2025 jsme realizovali projekt „Výměna oken v objektu obecního úřadu“. Předmětem projektu byla výměna 26 ks oken v budově obecního úřadu Holenice. Celkové náklady dosáhly hodnoty 690.479,- Kč, z toho Liberecký kraj poskytl dotaci ve výši 345.240,- Kč.",
    foto: { soubor: "/obrazky/vymena-oken.webp", popis: "Nová okna v budově obecního úřadu" },
    podporaLK: true,
  },
  {
    slug: "sdh-holenice-na-okrskove-soutezi",
    nazev: "SDH Holenice na okrskové soutěži",
    datum: "2024-06-02",
    datumText: "2. 6. 2024",
    kategorie: "Akce",
    perex: "Družstvo našeho sboru dobrovolných hasičů se utkalo s okolními sbory na okrskové soutěži v požárním sportu.",
    foto: { soubor: "/obrazky/sdh-souteze.webp", popis: "Družstvo SDH Holenice na okrskové soutěži" },
  },
];

export const kategorieAktualit = ["Oznámení", "Akce", "Ze zastupitelstva"] as const;

export function aktualitySerazene(): Aktualita[] {
  return seraditOdNejnovejsich(aktuality, (a) => a.datum);
}

export function aktualityNaUvod(): Aktualita[] {
  return aktuality.filter((a) => !a.podporaLK).slice(0, 3);
}

export function najitAktualitu(slug: string): Aktualita | undefined {
  return aktuality.find((a) => a.slug === slug);
}

export function dalsiAktuality(slug: string, pocet = 3): Aktualita[] {
  const serazene = aktualitySerazene();
  const index = serazene.findIndex((a) => a.slug === slug);
  return [...serazene.slice(index + 1), ...serazene.slice(0, index)].filter((a) => !a.podporaLK).slice(0, pocet);
}
