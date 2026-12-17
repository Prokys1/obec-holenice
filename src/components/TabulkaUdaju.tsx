import { Fragment, type CSSProperties } from "react";
import type { Udaj } from "@/data/obec";
import styles from "./TabulkaUdaju.module.css";

type Vlastnosti = {
  udaje: Udaj[];
  sirkaPopisu?: number;
  popisek?: string;
};

export default function TabulkaUdaju({ udaje, sirkaPopisu = 260, popisek }: Vlastnosti) {
  const styl = { "--sirka-popisu": `${sirkaPopisu}px` } as CSSProperties;
  return (
    <dl className={`${styles.tabulkaUdaju} karta`} style={styl} aria-label={popisek}>
      {udaje.map((u) => (
        <div key={u.popis} className={styles.radek}>
          <dt>{u.popis}</dt>
          <dd>
            {u.hodnota.split("\n").map((radek, i) => (
              <Fragment key={i}>
                {i > 0 && <br />}
                {radek}
              </Fragment>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
