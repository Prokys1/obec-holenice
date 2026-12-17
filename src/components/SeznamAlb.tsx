"use client";

import Link from "next/link";
import { useState } from "react";
import { Calendar } from "lucide-react";
import Filtry from "./Filtry";
import type { Aktualita } from "@/data/aktuality";
import { prazdneFiltry, vyhovujeFiltrum } from "@/lib/filtrovani";
import { rokZData } from "@/lib/datum";
import { srcSetFotky } from "@/lib/obrazky";
import styles from "./SeznamAlb.module.css";

type Vlastnosti = {
  alba: Aktualita[];
  roky: number[];
};

export default function SeznamAlb({ alba, roky }: Vlastnosti) {
  const [filtry, setFiltry] = useState(prazdneFiltry);
  const zobrazena = alba.filter((a) => vyhovujeFiltrum({ rok: rokZData(a.datum), text: a.nazev }, filtry));
  return (
    <>
      <Filtry id="alba" hodnoty={filtry} onZmena={setFiltry} roky={roky} hledatPopisek="Hledat v albech…" />
      {zobrazena.length > 0 ? (
        <ul className={`${styles.alba} seznam-bez-odrazek`}>
          {zobrazena.map((a) => (
            <li key={a.slug} className={`${styles.album} karta`}>
              <img src={a.foto.soubor} srcSet={srcSetFotky(a.foto.soubor)} sizes="(min-width: 761px) 400px, 100vw" alt="" width={281} height={180} loading="lazy" />
              <div className={styles.text}>
                <p className="datum-s-ikonou">
                  <Calendar size={16} strokeWidth={1.5} aria-hidden="true" />
                  {a.datumText}
                </p>
                <h2>
                  <Link href={`/aktuality/${a.slug}/`}>{a.nazev}</Link>
                </h2>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className={`karta ${styles.prazdne}`}>Zadaným filtrům neodpovídá žádné album.</p>
      )}
    </>
  );
}
