import { User } from "lucide-react";
import type { Osoba } from "@/data/obec";
import { odkazTelefon } from "@/data/navigace";
import styles from "./KartaOsoby.module.css";

type Vlastnosti = { osoba: Osoba };

export default function KartaOsoby({ osoba }: Vlastnosti) {
  return (
    <article className={`${styles.osoba} karta`}>
      <span className={`ikona-kruh ${styles.foto}`}>
        <User size={28} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <div className={styles.text}>
        <p className={styles.funkce}>{osoba.funkce}</p>
        <h3 className={styles.jmeno}>{osoba.jmeno}</h3>
        {(osoba.telefon || osoba.email) && (
          <p className={styles.kontakt}>
            {osoba.telefon && <a href={odkazTelefon(osoba.telefon)}>{osoba.telefon}</a>}
            {osoba.telefon && osoba.email && " · "}
            {osoba.email && <a href={`mailto:${osoba.email}`}>{osoba.email}</a>}
          </p>
        )}
      </div>
    </article>
  );
}
