import { Download, FileText } from "lucide-react";
import type { Soubor } from "@/data/dokumenty";
import styles from "./SouborKeStazeni.module.css";

type Vlastnosti = { soubor: Soubor };

export default function SouborKeStazeni({ soubor }: Vlastnosti) {
  return (
    <a className={`${styles.soubor} karta`} href={soubor.odkaz ?? "#"}>
      <span className="ikona-ctverec">
        <FileText size={20} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <span className={styles.text}>
        <span className={styles.nazev}>{soubor.nazev}</span>
        <span className={styles.popis}>{soubor.popis}</span>
      </span>
      <Download className={styles.stahnout} size={24} strokeWidth={1.5} aria-hidden="true" />
      <span className="vizualne-skryte">Stáhnout</span>
    </a>
  );
}
