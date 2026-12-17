"use client";

import { useState } from "react";
import Filtry from "./Filtry";
import TabulkaDokumentu, { type RadekDokumentu } from "./TabulkaDokumentu";
import { prazdneFiltry, vyhovujeFiltrum } from "@/lib/filtrovani";
import { rokZData } from "@/lib/datum";
import styles from "./FiltrovaneDokumenty.module.css";

type Vlastnosti = {
  id: string;
  radky: RadekDokumentu[];
  roky: number[];
  kategorie?: string[];
  hledatPopisek: string;
  popisek: string;
  popisekData?: string;
  sKategorii?: boolean;
  seSejmutim?: boolean;
};

export default function FiltrovaneDokumenty({ id, radky, roky, kategorie = [], hledatPopisek, ...vlastnostiTabulky }: Vlastnosti) {
  const [filtry, setFiltry] = useState(prazdneFiltry);
  const zobrazene = radky.filter((r) => vyhovujeFiltrum({ kategorie: r.kategorie, rok: rokZData(r.datum), text: r.nazev }, filtry));
  return (
    <div className={styles.dokumenty}>
      <Filtry id={id} hodnoty={filtry} onZmena={setFiltry} roky={roky} kategorie={kategorie} hledatPopisek={hledatPopisek} />
      <TabulkaDokumentu radky={zobrazene} {...vlastnostiTabulky} />
    </div>
  );
}
