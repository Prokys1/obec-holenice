import type { Metadata } from "next";
import { Building, Clock, Mail, MapPin, Phone } from "lucide-react";
import StrankaSMenu from "@/components/StrankaSMenu";
import KartaOsoby from "@/components/KartaOsoby";
import { odkazTelefon, urad } from "@/data/navigace";
import { kontaktniOsoby } from "@/data/obec";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Kontakty", description: "Adresa, telefon, e-mail a úřední hodiny Obecního úřadu Holenice." };

const ikona = { size: 22, strokeWidth: 1.5, "aria-hidden": true } as const;

export default function StrankaKontakty() {
  return (
    <StrankaSMenu titulek="Kontakty" drobecky={[{ nazev: "Kontakty" }]}>
      <div className={styles.horni}>
        <section className={`${styles.urad} karta`} aria-labelledby="nadpis-urad">
          <h2 id="nadpis-urad">{urad.nazev}</h2>
          <dl>
            <div>
              <dt>
                <MapPin {...ikona} />
                Adresa
              </dt>
              <dd>{urad.adresa}</dd>
            </div>
            <div>
              <dt>
                <Phone {...ikona} />
                Telefon
              </dt>
              <dd>
                <a href={odkazTelefon(urad.telefon)}>{urad.telefon}</a>, <a href={odkazTelefon(urad.telefonPevny)}>{urad.telefonPevny}</a>
              </dd>
            </div>
            <div>
              <dt>
                <Mail {...ikona} />
                E-mail
              </dt>
              <dd>
                <a href={`mailto:${urad.email}`}>{urad.email}</a>
              </dd>
            </div>
            <div>
              <dt>
                <Building {...ikona} />
                IČO
              </dt>
              <dd>{urad.ico}</dd>
            </div>
          </dl>
          <div className={styles.hodiny}>
            <h3>
              <Clock {...ikona} />
              Úřední hodiny
            </h3>
            <p>
              <span>Středa</span>
              <span>18:00–20:00</span>
            </p>
          </div>
        </section>
        <a className={styles.mapa} href="https://mapy.cz/?q=Holenice%2071" rel="noopener">
          <img src="/obrazky/mapa-holenice.webp" alt="Mapa s polohou obecního úřadu v Holenicích – otevřít v mapách" width={590} height={438} />
        </a>
      </div>

      <section aria-labelledby="nadpis-lide">
        <h2 id="nadpis-lide" className={styles.nadpisLide}>
          Starosta a zastupitelstvo
        </h2>
        <div className={styles.osoby}>
          {kontaktniOsoby.map((o) => (
            <KartaOsoby key={o.jmeno} osoba={o} />
          ))}
        </div>
      </section>
    </StrankaSMenu>
  );
}
