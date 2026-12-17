"use client";

import type { FormEvent } from "react";
import { Search } from "lucide-react";
import type { HodnotyFiltru } from "@/lib/filtrovani";
import styles from "./Filtry.module.css";

type Vlastnosti = {
  id: string;
  hodnoty: HodnotyFiltru;
  onZmena: (hodnoty: HodnotyFiltru) => void;
  roky?: number[];
  kategorie?: string[];
  popisekKategorie?: string;
  hledatPopisek: string;
  tlacitko?: boolean;
};

export default function Filtry({ id, hodnoty, onZmena, roky = [], kategorie = [], popisekKategorie = "Kategorie", hledatPopisek, tlacitko = true }: Vlastnosti) {
  const popisekHledani = hledatPopisek.replace("…", "");
  const odeslat = (udalost: FormEvent<HTMLFormElement>) => udalost.preventDefault();
  return (
    <form className={styles.filtry} role="search" aria-label={`Filtrovat: ${popisekHledani}`} onSubmit={odeslat}>
      {kategorie.length > 0 && (
        <div className={`${styles.poleObal} ${styles.kategorie}`}>
          <label className="vizualne-skryte" htmlFor={`${id}-kategorie`}>
            {popisekKategorie}
          </label>
          <select className="pole" id={`${id}-kategorie`} value={hodnoty.kategorie} onChange={(e) => onZmena({ ...hodnoty, kategorie: e.target.value })}>
            <option value="">{popisekKategorie}: všechny</option>
            {kategorie.map((k) => (
              <option key={k} value={k}>
                {popisekKategorie}: {k}
              </option>
            ))}
          </select>
        </div>
      )}
      {roky.length > 0 && (
        <div className={`${styles.poleObal} ${styles.rok}`}>
          <label className="vizualne-skryte" htmlFor={`${id}-rok`}>
            Rok
          </label>
          <select className="pole" id={`${id}-rok`} value={hodnoty.rok} onChange={(e) => onZmena({ ...hodnoty, rok: e.target.value })}>
            <option value="">Rok: všechny</option>
            {roky.map((r) => (
              <option key={r} value={String(r)}>
                Rok: {r}
              </option>
            ))}
          </select>
        </div>
      )}
      <div className={`${styles.poleObal} ${styles.hledat}`}>
        <label className="vizualne-skryte" htmlFor={`${id}-hledat`}>
          {popisekHledani}
        </label>
        <input className="pole" id={`${id}-hledat`} type="search" placeholder={hledatPopisek} value={hodnoty.hledat} onChange={(e) => onZmena({ ...hodnoty, hledat: e.target.value })} />
        <Search size={20} strokeWidth={1.5} aria-hidden="true" />
      </div>
      {tlacitko && (
        <button className="tlacitko" type="submit">
          Filtrovat
        </button>
      )}
    </form>
  );
}
