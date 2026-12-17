"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import { navigace, type SekceMenu } from "@/data/navigace";
import { jeUvnitr, sLomitkem } from "@/lib/cesta";
import styles from "./Hlavicka.module.css";

function jeAktivniSekce(sekce: SekceMenu, cesta: string): boolean {
  const odkazy = [sekce.odkaz, ...(sekce.polozky ?? []).flatMap((p) => [p.odkaz, ...(p.podpolozky ?? []).map((pp) => pp.odkaz)])];
  return odkazy.some((o) => jeUvnitr(cesta, o));
}

export default function Hlavicka() {
  const cesta = sLomitkem(usePathname());
  const [otevrenaSekce, setOtevrenaSekce] = useState<number | null>(null);
  const [menuOtevrene, setMenuOtevrene] = useState(false);
  const hlavickaRef = useRef<HTMLElement>(null);
  const hledatMobilRef = useRef<HTMLInputElement>(null);

  const zavritVse = () => {
    setOtevrenaSekce(null);
    setMenuOtevrene(false);
  };

  useEffect(() => {
    const klik = (udalost: MouseEvent) => {
      if (!hlavickaRef.current?.contains(udalost.target as Node)) setOtevrenaSekce(null);
    };
    const klavesa = (udalost: KeyboardEvent) => {
      if (udalost.key !== "Escape") return;
      setOtevrenaSekce(null);
    };
    document.addEventListener("click", klik);
    document.addEventListener("keydown", klavesa);
    return () => {
      document.removeEventListener("click", klik);
      document.removeEventListener("keydown", klavesa);
    };
  }, []);

  const otevritHledani = () => {
    setMenuOtevrene(true);
    requestAnimationFrame(() => hledatMobilRef.current?.focus());
  };

  return (
    <header ref={hlavickaRef} className={`${styles.hlavicka} ${menuOtevrene ? styles.menuOtevrene : ""}`}>
      <div className={`${styles.horniLista} obal`}>
        <Link className={styles.znakNazev} href="/" onClick={zavritVse}>
          <img src="/znak_holenice.webp" alt="" width={44} height={51} />
          <span>
            <strong>Obec Holenice</strong>
            <small>Oficiální stránky obce</small>
          </span>
        </Link>

        <form className={`${styles.hledani} ${styles.hledaniPc}`} action="/hledat/" role="search" aria-label="Hledat na webu">
          <label className="vizualne-skryte" htmlFor="hledat-pc">
            Hledat na webu
          </label>
          <input id="hledat-pc" name="q" type="search" placeholder="Hledat na webu…" />
          <button type="submit" aria-label="Hledat">
            <Search size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </form>

        <div className={styles.mobilTlacitka}>
          <button className={`${styles.mtl} ${styles.mtlHledat}`} type="button" onClick={otevritHledani}>
            <Search size={22} strokeWidth={1.5} aria-hidden="true" />
            <span>Hledat</span>
          </button>
          <button
            className={`${styles.mtl} ${styles.mtlMenu}`}
            type="button"
            aria-expanded={menuOtevrene}
            aria-controls="hlavni-navigace"
            onClick={() => setMenuOtevrene(!menuOtevrene)}
          >
            {menuOtevrene ? <X size={22} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={22} strokeWidth={1.5} aria-hidden="true" />}
            <span>{menuOtevrene ? "Zavřít" : "Menu"}</span>
          </button>
        </div>
      </div>

      <nav id="hlavni-navigace" className={styles.navigace} aria-label="Hlavní navigace">
        <form className={`${styles.hledani} ${styles.hledaniMobil}`} action="/hledat/" role="search" aria-label="Hledat na webu" onSubmit={zavritVse}>
          <label className="vizualne-skryte" htmlFor="hledat-mobil">
            Hledat na webu
          </label>
          <input ref={hledatMobilRef} id="hledat-mobil" name="q" type="search" placeholder="Hledat na webu…" />
          <button type="submit" aria-label="Hledat">
            <Search size={20} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </form>

        <ul className={`${styles.menu} obal`}>
          {navigace.map((sekce, i) => (
            <li key={sekce.nazev} className={`${styles.sekce} ${jeAktivniSekce(sekce, cesta) ? styles.aktivni : ""}`}>
              {sekce.polozky ? (
                <>
                  <button
                    className={styles.sekceTlacitko}
                    type="button"
                    aria-expanded={otevrenaSekce === i}
                    aria-controls={`podmenu-${i}`}
                    onClick={() => setOtevrenaSekce(otevrenaSekce === i ? null : i)}
                  >
                    {sekce.nazev}
                    <ChevronDown size={16} strokeWidth={1.5} aria-hidden="true" />
                  </button>
                  <ul className={`${styles.podmenu} ${otevrenaSekce === i ? styles.otevrene : ""}`} id={`podmenu-${i}`}>
                    {sekce.polozky.map((p) => (
                      <li key={p.odkaz}>
                        <Link href={p.odkaz} aria-current={cesta === p.odkaz ? "page" : undefined} onClick={zavritVse}>
                          {p.nazev}
                        </Link>
                        {p.podpolozky && (
                          <ul>
                            {p.podpolozky.map((pp) => (
                              <li key={pp.odkaz}>
                                <Link className={styles.druhaUroven} href={pp.odkaz} aria-current={cesta === pp.odkaz ? "page" : undefined} onClick={zavritVse}>
                                  {pp.nazev}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link className={styles.sekceOdkaz} href={sekce.odkaz} aria-current={cesta === sekce.odkaz ? "page" : undefined} onClick={zavritVse}>
                  {sekce.nazev}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div className={styles.pruh} aria-hidden="true" />
    </header>
  );
}
