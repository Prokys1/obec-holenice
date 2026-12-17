import { dnes, naDatum, rozdilDni } from "@/lib/datum";

export interface Soubor {
  nazev: string;
  popis: string;
  odkaz?: string;
}

export interface Zapis {
  nazev: string;
  zverejneno: string;
}

export const zapisyZastupitelstva: Zapis[] = [
  { nazev: "Zápis ze zasedání OZ č. 11/2026 ze dne 25. 11. 2026", zverejneno: "2026-11-27" },
  { nazev: "Zápis ze zasedání OZ č. 10/2026 – ustavující", zverejneno: "2026-11-05" },
  { nazev: "Svolání ustavujícího zasedání OZ", zverejneno: "2026-10-25" },
  { nazev: "Zápis ze zasedání OZ č. 9/2026", zverejneno: "2026-10-01" },
  { nazev: "Zápis ze zasedání OZ č. 8/2026", zverejneno: "2026-08-30" },
  { nazev: "Zápis ze zasedání OZ č. 7/2026", zverejneno: "2026-07-30" },
  { nazev: "Zápis ze zasedání OZ č. 6/2026", zverejneno: "2026-06-26" },
  { nazev: "Zápis ze zasedání OZ č. 5/2026", zverejneno: "2026-05-28" },
  { nazev: "Zápis ze zasedání OZ č. 4/2026", zverejneno: "2026-04-30" },
  { nazev: "Zápis ze zasedání OZ č. 3/2026 ze dne 25. 3. 2026", zverejneno: "2026-03-27" },
];

export const zastaveneUzemi: { nadpis: string; soubory: Soubor[] }[] = [
  {
    nadpis: "Aktualizace zastavěného území 2026",
    soubory: [
      { nazev: "Vyhláška 2026", popis: "PDF · vyvěšeno 6. 5. 2026 · sejmuto 8. 6. 2026" },
      { nazev: "Textová část 2026", popis: "PDF · vyvěšeno 6. 5. 2026 · sejmuto 8. 6. 2026" },
      { nazev: "Hlavní výkres 2026", popis: "PDF · vyvěšeno 6. 5. 2026 · sejmuto 8. 6. 2026" },
      { nazev: "Výkres změn 2026", popis: "PDF · vyvěšeno 6. 5. 2026 · sejmuto 8. 6. 2026" },
      { nazev: "Zahájení řízení Obec – Cetin", popis: "PDF · vyvěšeno 26. 3. 2026 · sejmuto 21. 5. 2026" },
    ],
  },
  {
    nadpis: "Vymezení zastavěného území 2009",
    soubory: [
      { nazev: "Veřejná vyhláška o zastavěném území", popis: "PDF · vyvěšeno 4. 11. 2009 · sejmuto 15. 12. 2009" },
      { nazev: "Mapa zastavěného území", popis: "PDF · vyvěšeno 4. 11. 2009 · sejmuto 15. 12. 2009" },
      { nazev: "Usnesení o zastavěném území", popis: "PDF · vyvěšeno 4. 11. 2009 · sejmuto 15. 12. 2009" },
      { nazev: "Vymezení zastavěného území", popis: "PDF · vyvěšeno 4. 11. 2009 · sejmuto 15. 12. 2009" },
    ],
  },
];

export const formulareMistniPoplatky: Soubor[] = [
  { nazev: "Ohlášení k místnímu poplatku za obecní systém odpadového hospodářství", popis: "DOCX · k obecně závazné vyhlášce č. 1/2021" },
  { nazev: "Přiznání k místnímu poplatku ze psů", popis: "DOCX · k obecně závazné vyhlášce č. 1/2020" },
  { nazev: "Ohlášení k místnímu poplatku z pobytu", popis: "DOCX · k obecně závazné vyhlášce č. 6/2023" },
];

export const formulareOstatni: Soubor[] = [
  { nazev: "Žádost o povolení kácení dřevin", popis: "DOCX" },
];

export const dokumentyGDPR: Soubor[] = [
  { nazev: "Poučení o zpracování osobních údajů", popis: "PDF" },
  { nazev: "Přehled zpracovávaných agend osobních údajů obce Holenice", popis: "XLS" },
];

export const dokumentySvoz: Soubor[] = [
  { nazev: "Harmonogram svozu na rok 2026", popis: "PDF, 180 kB" },
  { nazev: "Obecně závazná vyhláška o poplatku za odpad", popis: "PDF, 310 kB" },
];

export const svozOdpadu = {
  druh: "Směsný komunální odpad",
  kratce: "Směsný odpad",
  interval: "každých 14 dní, středa",
  prvniSvoz: "2026-11-25",
  intervalDni: 14,
};

export function nejblizsiSvoz(kdy: Date = dnes()): Date {
  const prvni = naDatum(svozOdpadu.prvniSvoz);
  if (kdy <= prvni) return prvni;
  const uplynulo = rozdilDni(prvni, kdy);
  const pocetIntervalu = Math.ceil(uplynulo / svozOdpadu.intervalDni);
  return new Date(prvni.getFullYear(), prvni.getMonth(), prvni.getDate() + pocetIntervalu * svozOdpadu.intervalDni);
}
