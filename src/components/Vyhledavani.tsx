"use client";

import Link from "next/link";
import { useState } from "react";
import { Search } from "lucide-react";
import { bezDiakritiky } from "@/lib/filtrovani";
import styles from "./Vyhledavani.module.css";

export interface PolozkaHledani {
  nazev: string;
  odkaz: string;
  druh: string;
  text: string;
}

type Vlastnosti = {
  polozky: PolozkaHledani[];
  pocatecniDotaz: string;
};

export default function Vyhledavani({ polozky, pocatecniDotaz }: Vlastnosti) {
  const [dotaz, setDotaz] = useState(pocatecniDotaz);
  const hledane = bezDiakritiky(dotaz.trim());
  const nalezene = hledane ? polozky.filter((p) => bezDiakritiky(p.text).includes(hledane)) : [];
  const zprava = !hledane ? "Zadejte, co hledáte." : nalezene.length > 0 ? `Nalezeno výsledků: ${nalezene.length}` : "Nebyl nalezen žádný výsledek.";

  return (
    <>
      <form className={styles.hledani} action="/hledat/" role="search" aria-label="Vyhledávání na stránce">
        <label className="vizualne-skryte" htmlFor="hledat-stranka">
          Hledaný výraz
        </label>
        <input className="pole" id="hledat-stranka" name="q" type="search" placeholder="Hledat na webu…" value={dotaz} onChange={(e) => setDotaz(e.target.value)} />
        <button className="tlacitko" type="submit">
          <Search size={18} strokeWidth={1.5} aria-hidden="true" />
          Hledat
        </button>
      </form>
      <p className={styles.pocet} role="status">
        {zprava}
      </p>
      <ul className={`${styles.vysledky} seznam-bez-odrazek`}>
        {nalezene.map((p) => (
          <li key={p.druh + p.odkaz + p.nazev}>
            <Link className="karta" href={p.odkaz}>
              <span className={styles.druh}>{p.druh}</span>
              <span className={styles.nazev}>{p.nazev}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
