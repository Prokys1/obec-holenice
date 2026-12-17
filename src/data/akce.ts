import { dnes, naDatum, seraditOdNejnovejsich } from "@/lib/datum";

export interface Akce {
  nazev: string;
  datum: string;
  popis: string;
}

export const akce: Akce[] = [
  { nazev: "Mikulášská nadílka", datum: "2026-12-06", popis: "Mikuláš bude obcházet obec" },
  { nazev: "Zábava v Holenicích", datum: "2025-06-28", popis: "letní večer s hudbou, který pořádal SDH Holenice" },
  { nazev: "Oslava 80. výročí konce 2. sv. války", datum: "2025-05-08", popis: "vzpomínkové setkání u pomníku padlých" },
  { nazev: "SDH Holenice na okrskové soutěži", datum: "2024-06-02", popis: "soutěž v požárním sportu" },
];

export function nadchazejiciAkce(kdy: Date = dnes()): Akce[] {
  return (
    akce
      .filter((a) => naDatum(a.datum) >= kdy)
      .sort((a, b) => naDatum(a.datum).getTime() - naDatum(b.datum).getTime())
  );
}

export function probehleAkce(kdy: Date = dnes()): Akce[] {
  return seraditOdNejnovejsich(akce.filter((a) => naDatum(a.datum) < kdy), (a) => a.datum);
}
