import type { Metadata } from "next";
import { Clock, MapPin } from "lucide-react";
import StrankaSMenu from "@/components/StrankaSMenu";
import { urad } from "@/data/navigace";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "CzechPOINT" };

export default function StrankaCzechPoint() {
  return (
    <StrankaSMenu
      titulek="CzechPOINT"
      uvodniText="CzechPOINT je dostupný na obecním úřadě v úředních hodinách."
      drobecky={[{ nazev: "Služby", odkaz: "/sluzby/" }, { nazev: "CzechPOINT" }]}
      sekce="Služby"
    >
      <div className={styles.horni}>
        <div className={`${styles.logo} karta`}>
          <img src="/obrazky/logo-czechpoint.png" alt="Logo Czech POINT" width={240} height={137} />
        </div>
        <section className={`${styles.kde} karta`} aria-labelledby="nadpis-kde">
          <h2 id="nadpis-kde">Kde a kdy</h2>
          <p>
            <MapPin size={22} strokeWidth={1.5} aria-hidden="true" />
            {urad.nazev}, {urad.adresa}
          </p>
          <p>
            <Clock size={22} strokeWidth={1.5} aria-hidden="true" />
            {urad.uredniHodiny}
          </p>
        </section>
      </div>
      <p className={styles.poznamka}>
        Podrobné informace o projektu CzechPOINT získáte na oficiálních stránkách{" "}
        <a href="https://www.czechpoint.cz/" rel="noopener">
          www.czechpoint.cz
        </a>
      </p>
    </StrankaSMenu>
  );
}
