"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { najitSekci, type PolozkaMenu } from "@/data/navigace";
import { jeUvnitr, sLomitkem } from "@/lib/cesta";
import styles from "./BocniMenu.module.css";

type Vlastnosti = { sekce: string };

function vnorene(p: PolozkaMenu): PolozkaMenu[] {
  return p.podpolozky ?? p.podstranky ?? [];
}

export default function BocniMenu({ sekce: nazevSekce }: Vlastnosti) {
  const sekce = najitSekci(nazevSekce);
  const cesta = sLomitkem(usePathname());
  if (!sekce) return null;

  const jeAktivni = (p: PolozkaMenu) => cesta === p.odkaz;
  const jeOtevrena = (p: PolozkaMenu) => jeUvnitr(cesta, p.odkaz) || vnorene(p).some((v) => jeUvnitr(cesta, v.odkaz));

  return (
    <nav className={`${styles.bocniMenu} karta`} aria-label={`Podmenu ${sekce.nazev}`}>
      <p className={styles.nadpis}>{sekce.nazev}</p>
      <ul className="seznam-bez-odrazek">
        {(sekce.polozky ?? []).map((p) => {
          const otevrena = jeOtevrena(p) && vnorene(p).length > 0;
          const aktivni = jeAktivni(p) && !otevrena;
          return (
            <li key={p.odkaz + p.nazev}>
              <Link
                href={p.odkaz}
                className={`${styles.polozka} ${aktivni ? styles.aktivni : ""} ${otevrena ? styles.otevrena : ""}`}
                aria-current={aktivni ? "page" : undefined}
              >
                <span>{p.nazev}</span>
                <ChevronRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </Link>
              {otevrena && (
                <ul className="seznam-bez-odrazek">
                  {vnorene(p).map((v) => (
                    <li key={v.odkaz + v.nazev}>
                      <Link
                        href={v.odkaz}
                        className={`${styles.polozka} ${styles.vnorena} ${jeAktivni(v) ? styles.aktivni : ""}`}
                        aria-current={jeAktivni(v) ? "page" : undefined}
                      >
                        <span>{v.nazev}</span>
                        <ChevronRight size={16} strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
