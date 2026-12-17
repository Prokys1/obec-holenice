import { dnes, naDatum, rokZData, seraditOdNejnovejsich } from "@/lib/datum";

export interface Dokument {
  nazev: string;
  kategorie: string;
  vyveseno: string;
  sejmuti: string;
  soubor?: string;
}

const mikroregion = (nazev: string, vyveseno: string, sejmuti: string): Dokument => ({ nazev, kategorie: "Mikroregion Tábor", vyveseno, sejmuti });
const rozpocet = (nazev: string, vyveseno: string, sejmuti: string): Dokument => ({ nazev, kategorie: "Rozpočet obce", vyveseno, sejmuti });
const zaverecnyUcet = (nazev: string, vyveseno: string, sejmuti: string): Dokument => ({ nazev, kategorie: "Závěrečný účet", vyveseno, sejmuti });

export const dokumentyDesky: Dokument[] = [
  mikroregion("Rozpočtové opatření č. 5/2026", "2026-12-02", "2026-12-17"),
  mikroregion("Rozpočet 2027 + výhled", "2026-12-02", "2026-12-17"),
  mikroregion("Návrh rozpočtu 2027", "2026-11-13", "2026-11-28"),
  mikroregion("Střednědobý výhled rozpočtu 2028–2030 – návrh", "2026-11-13", "2026-11-28"),
  mikroregion("Očekávané plnění rozpočtu k 31. 12. 2026", "2026-11-13", "2026-11-28"),
  mikroregion("Rozpočtové opatření č. 4/2026", "2026-11-04", "2026-11-19"),
  mikroregion("Rozpočtové opatření č. 3/2026", "2026-09-09", "2026-09-24"),
  mikroregion("Rozpočtové opatření č. 2/2026", "2026-06-17", "2026-07-02"),
  mikroregion("Závěrečný účet 2025", "2026-06-17", "2026-07-02"),
  mikroregion("Veřejné zasedání 4. 6. 2026", "2026-05-27", "2026-06-11"),
  rozpocet("Rozpočtové opatření č. 5/2026", "2026-10-01", "2026-10-16"),
  rozpocet("Rozpočtové opatření č. 4/2026", "2026-07-30", "2026-08-15"),
  rozpocet("Rozpočtové opatření č. 3/2026", "2026-06-26", "2026-07-11"),
  rozpocet("Rozpočtové opatření č. 2/2026", "2026-04-30", "2026-05-14"),
  rozpocet("Rozpočtové opatření č. 1/2026", "2026-02-26", "2026-03-11"),
  rozpocet("Rozpočtové opatření č. 10/2025", "2025-12-31", "2026-01-15"),
  rozpocet("Rozpočet obce 2026", "2025-12-30", "2026-01-15"),
  rozpocet("Návrh rozpočtu 2026", "2025-11-30", "2025-12-30"),
  zaverecnyUcet("Závěrečný účet 2025", "2026-03-27", "2026-04-12"),
  zaverecnyUcet("Zpráva o kontrole hospodaření 2025", "2026-03-27", "2026-04-12"),
  zaverecnyUcet("Rozvaha 2025", "2026-03-27", "2026-04-12"),
  zaverecnyUcet("Příloha 2025", "2026-03-27", "2026-04-12"),
  zaverecnyUcet("FIN 2-12 (2025)", "2026-03-27", "2026-04-12"),
  zaverecnyUcet("Návrh závěrečného účtu 2025", "2026-02-22", "2026-03-27"),
  zaverecnyUcet("Příloha 2025", "2026-02-22", "2026-03-27"),
  zaverecnyUcet("Rozvaha 2025", "2026-02-22", "2026-03-27"),
  zaverecnyUcet("Výkaz 2025", "2026-02-22", "2026-03-27"),
  zaverecnyUcet("FIN 2-12 (2025)", "2026-02-22", "2026-03-27"),
  zaverecnyUcet("Zpráva o přezkoumání hospodaření 2025", "2026-02-10", "2026-03-27"),
];

export function jeAktualni(dokument: Dokument, kdy: Date = dnes()): boolean {
  return naDatum(dokument.sejmuti) >= kdy && naDatum(dokument.vyveseno) <= kdy;
}

export function aktualniDokumenty(kdy: Date = dnes()): Dokument[] {
  return seraditOdNejnovejsich(dokumentyDesky.filter((d) => jeAktualni(d, kdy)), (d) => d.vyveseno);
}

export function archivDokumentu(kdy: Date = dnes()): Dokument[] {
  return seraditOdNejnovejsich(dokumentyDesky.filter((d) => naDatum(d.sejmuti) < kdy), (d) => d.vyveseno);
}

export function dokumentyKategorie(kategorie: string): Dokument[] {
  return seraditOdNejnovejsich(dokumentyDesky.filter((d) => d.kategorie === kategorie), (d) => d.vyveseno);
}

export function kategorieDokumentu(dokumenty: Dokument[]): string[] {
  return [...new Set(dokumenty.map((d) => d.kategorie))].sort((a, b) => a.localeCompare(b, "cs"));
}

export function rokyDokumentu(dokumenty: Dokument[]): number[] {
  return [...new Set(dokumenty.map((d) => rokZData(d.vyveseno)))].sort((a, b) => b - a);
}
