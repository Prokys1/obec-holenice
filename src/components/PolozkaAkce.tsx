import type { Akce } from "@/data/akce";
import { denAMesic, formatDatum } from "@/lib/datum";
import styles from "./PolozkaAkce.module.css";

type Vlastnosti = {
  akce: Akce;
  probehla?: boolean;
};

export default function PolozkaAkce({ akce, probehla = false }: Vlastnosti) {
  const { den, mesic } = denAMesic(akce.datum);
  const popis = probehla ? `${formatDatum(akce.datum)} · ${akce.popis}` : akce.popis;
  return (
    <article className={`${styles.akce} karta ${probehla ? styles.probehla : ""}`}>
      <time className={styles.datum} dateTime={akce.datum}>
        <span className={styles.den}>{den}</span>
        <span className={styles.mesic}>{mesic}</span>
        <span className="vizualne-skryte">{formatDatum(akce.datum)}</span>
      </time>
      <div className={styles.text}>
        <h3>{akce.nazev}</h3>
        <p>{popis}</p>
      </div>
    </article>
  );
}
