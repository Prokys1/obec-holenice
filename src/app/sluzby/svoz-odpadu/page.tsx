import type { Metadata } from "next";
import { Trash } from "lucide-react";
import StrankaSMenu from "@/components/StrankaSMenu";
import SouborKeStazeni from "@/components/SouborKeStazeni";
import InfoPanel from "@/components/InfoPanel";
import { dokumentySvoz, nejblizsiSvoz, svozOdpadu } from "@/data/dokumenty";
import { denAMesic } from "@/lib/datum";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Svoz odpadu" };

export default function StrankaSvozOdpadu() {
  const svoz = nejblizsiSvoz();
  const iso = `${svoz.getFullYear()}-${String(svoz.getMonth() + 1).padStart(2, "0")}-${String(svoz.getDate()).padStart(2, "0")}`;
  const { den, mesic } = denAMesic(iso);
  return (
    <StrankaSMenu
      titulek="Svoz odpadu"
      uvodniText="Přehled termínů svozu, druhů odpadu a míst, kam můžete odpad odložit."
      drobecky={[{ nazev: "Služby", odkaz: "/sluzby/" }, { nazev: "Svoz odpadu" }]}
      sekce="Služby"
    >
      <section className={styles.nejblizsi} aria-labelledby="nadpis-nejblizsi">
        <time className={styles.datum} dateTime={iso}>
          <span className={styles.den}>{den}</span>
          <span className={styles.mesic}>{mesic}</span>
        </time>
        <div>
          <h2 id="nadpis-nejblizsi">Nejbližší svoz</h2>
          <p>
            {svozOdpadu.druh} – středa {svoz.getDate()}. {svoz.getMonth() + 1}.
          </p>
        </div>
      </section>

      <section aria-labelledby="nadpis-druhy">
        <h2 id="nadpis-druhy">Druhy odpadu</h2>
        <div className={`${styles.druh} karta`}>
          <span className="ikona-ctverec">
            <Trash size={24} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <div>
            <h3>{svozOdpadu.kratce}</h3>
            <p>{svozOdpadu.interval}</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="nadpis-soubory">
        <h2 id="nadpis-soubory">Dokumenty ke stažení</h2>
        <div className="karty-pod-sebou">
          {dokumentySvoz.map((s) => (
            <SouborKeStazeni key={s.nazev} soubor={s} />
          ))}
        </div>
      </section>

      <InfoPanel nadpis="Máte dotaz ke svozu?" />
    </StrankaSMenu>
  );
}
