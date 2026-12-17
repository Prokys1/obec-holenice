import Link from "next/link";
import { ChevronRight } from "lucide-react";
import styles from "./Drobecky.module.css";

export interface Drobek {
  nazev: string;
  odkaz?: string;
}

type Vlastnosti = { polozky: Drobek[] };

export default function Drobecky({ polozky }: Vlastnosti) {
  const cesta: Drobek[] = [{ nazev: "Úvod", odkaz: "/" }, ...polozky];
  return (
    <nav className={styles.drobecky} aria-label="Drobečková navigace">
      <ol>
        {cesta.map((d, i) => (
          <li key={d.nazev}>
            {i > 0 && <ChevronRight size={16} strokeWidth={1.5} aria-hidden="true" />}
            {i < cesta.length - 1 && d.odkaz ? <Link href={d.odkaz}>{d.nazev}</Link> : <span aria-current="page">{d.nazev}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
