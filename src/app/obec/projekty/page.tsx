import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import PodporaLK from "@/components/PodporaLK";
import { projekty } from "@/data/projekty";
import { srcSetFotky } from "@/lib/obrazky";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Projekty podpořené dotací" };

export default function StrankaProjekty() {
  return (
    <StrankaSMenu
      titulek="Projekty podpořené dotací"
      uvodniText="Projekty, které obec Holenice realizovala s podporou z rozpočtu Libereckého kraje."
      drobecky={[{ nazev: "Obec", odkaz: "/obec/" }, { nazev: "Projekty podpořené dotací" }]}
      sekce="Obec"
    >
      <PodporaLK siroky text="Všechny projekty byly podpořeny z rozpočtu Libereckého kraje" />

      <div className={styles.projekty}>
        {projekty.map((p) => (
          <article key={p.nazev} className={`${styles.projekt} karta`}>
            {p.foto && <img src={p.foto} srcSet={srcSetFotky(p.foto)} sizes="(min-width: 761px) 300px, 100vw" alt="" width={300} height={200} loading="lazy" />}
            <div className={styles.text}>
              <p className={styles.obdobi}>{p.obdobi}</p>
              <h2>{p.nazev}</h2>
              <p>{p.popis}</p>
              <dl>
                {p.celkoveNaklady && (
                  <div>
                    <dt>Celkové náklady</dt>
                    <dd>{p.celkoveNaklady}</dd>
                  </div>
                )}
                <div>
                  <dt>Dotace Libereckého kraje</dt>
                  <dd>{p.dotace}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>
    </StrankaSMenu>
  );
}
