import FiltrovaneDokumenty from "./FiltrovaneDokumenty";
import type { RadekDokumentu } from "./TabulkaDokumentu";
import { dokumentyKategorie, rokyDokumentu } from "@/data/deska";
import { jeNove } from "@/lib/datum";

type Vlastnosti = {
  kategorie: string;
  id: string;
  popisek: string;
  oznacitNove?: boolean;
};

export default function DokumentyKategorie({ kategorie, id, popisek, oznacitNove = false }: Vlastnosti) {
  const dokumenty = dokumentyKategorie(kategorie);
  const radky: RadekDokumentu[] = dokumenty.map((d) => ({
    nazev: d.nazev,
    datum: d.vyveseno,
    sejmuti: d.sejmuti,
    odkaz: d.soubor,
    nove: oznacitNove && jeNove(d.vyveseno),
  }));
  return <FiltrovaneDokumenty id={id} radky={radky} roky={rokyDokumentu(dokumenty)} hledatPopisek="Hledat v dokumentech…" popisek={popisek} />;
}
