export interface HodnotyFiltru {
  kategorie: string;
  rok: string;
  hledat: string;
}

export interface FiltrovatelnaPolozka {
  kategorie?: string;
  rok: number;
  text: string;
}

export const prazdneFiltry: HodnotyFiltru = { kategorie: "", rok: "", hledat: "" };

export function bezDiakritiky(text: string): string {
  return text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function vyhovujeFiltrum(polozka: FiltrovatelnaPolozka, filtry: HodnotyFiltru): boolean {
  const hledane = bezDiakritiky(filtry.hledat.trim());
  const kategorieSedi = !filtry.kategorie || polozka.kategorie === filtry.kategorie;
  const rokSedi = !filtry.rok || String(polozka.rok) === filtry.rok;
  const textSedi = !hledane || bezDiakritiky(polozka.text).includes(hledane);
  return kategorieSedi && rokSedi && textSedi;
}
