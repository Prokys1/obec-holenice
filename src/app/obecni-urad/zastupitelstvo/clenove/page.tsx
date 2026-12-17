import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import KartaOsoby from "@/components/KartaOsoby";
import TabulkaUdaju from "@/components/TabulkaUdaju";
import { vedeniObce, vyboryAFunkce, zastupitele } from "@/data/obec";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Členové zastupitelstva obce" };

export default function StrankaClenove() {
  return (
    <StrankaSMenu
      titulek="Členové zastupitelstva obce"
      uvodniText="Zastupitelstvo obce Holenice ve volebním období 2026–2030."
      drobecky={[
        { nazev: "Obecní úřad", odkaz: "/obecni-urad/" },
        { nazev: "Zastupitelstvo obce", odkaz: "/obecni-urad/zastupitelstvo/" },
        { nazev: "Členové zastupitelstva obce" },
      ]}
      sekce="Obecní úřad"
    >
      <section aria-labelledby="nadpis-vedeni">
        <h2 id="nadpis-vedeni">Vedení obce</h2>
        <div className={`${styles.mrizka} ${styles.dva}`}>
          {vedeniObce.map((o) => (
            <KartaOsoby key={o.jmeno} osoba={o} />
          ))}
        </div>
      </section>

      <section aria-labelledby="nadpis-zastupitelstvo">
        <h2 id="nadpis-zastupitelstvo">Zastupitelstvo obce</h2>
        <div className={`${styles.mrizka} ${styles.tri}`}>
          {zastupitele.map((o) => (
            <KartaOsoby key={o.jmeno} osoba={o} />
          ))}
        </div>
      </section>

      <section aria-labelledby="nadpis-vybory">
        <h2 id="nadpis-vybory">Výbory a další funkce</h2>
        <TabulkaUdaju udaje={vyboryAFunkce} sirkaPopisu={220} />
      </section>
    </StrankaSMenu>
  );
}
