"use client";

import { useState } from "react";
import { ArrowDownWideNarrow } from "lucide-react";
import Filtry from "./Filtry";
import KartaAktuality from "./KartaAktuality";
import type { Aktualita } from "@/data/aktuality";
import { prazdneFiltry, vyhovujeFiltrum } from "@/lib/filtrovani";
import { rokZData } from "@/lib/datum";
import styles from "./SeznamAktualit.module.css";

type Vlastnosti = {
  aktuality: Aktualita[];
  kategorie: readonly string[];
  roky: number[];
};

export default function SeznamAktualit({ aktuality, kategorie, roky }: Vlastnosti) {
  const [filtry, setFiltry] = useState(prazdneFiltry);
  const zobrazene = aktuality.filter((a) => vyhovujeFiltrum({ kategorie: a.kategorie, rok: rokZData(a.datum), text: `${a.nazev} ${a.perex}` }, filtry));
  const tlacitka = [{ nazev: "Vše", hodnota: "" }, ...kategorie.map((k) => ({ nazev: k, hodnota: k }))];

  return (
    <>
      <div className={styles.ovladani}>
        <div className={styles.kategorie} role="group" aria-label="Kategorie aktualit">
          {tlacitka.map((t) => (
            <button
              key={t.nazev}
              className={styles.stitekFiltr}
              type="button"
              aria-pressed={filtry.kategorie === t.hodnota}
              onClick={() => setFiltry({ ...filtry, kategorie: t.hodnota })}
            >
              {t.nazev}
            </button>
          ))}
        </div>
        <div className={styles.filtry}>
          <Filtry id="aktuality" hodnoty={filtry} onZmena={setFiltry} roky={roky} hledatPopisek="Hledat v aktualitách…" tlacitko={false} />
        </div>
      </div>

      <p className={styles.razeni}>
        <ArrowDownWideNarrow size={16} strokeWidth={1.5} aria-hidden="true" />
        Seřazeno podle data konání, od nejnovějších
      </p>

      {zobrazene.length > 0 ? (
        <div className={styles.karty}>
          {zobrazene.map((a) => (
            <KartaAktuality key={a.slug} aktualita={a} urovenNadpisu="h2" />
          ))}
        </div>
      ) : (
        <p className={`karta ${styles.prazdne}`}>Zadaným filtrům neodpovídá žádná aktualita.</p>
      )}
    </>
  );
}
