import Link from "next/link";
import { Building, ChevronRight, Clock, Lock, Mail, MapPin, Phone } from "lucide-react";
import { odkazTelefon, urad } from "@/data/navigace";
import styles from "./Paticka.module.css";

const ikona = { size: 18, strokeWidth: 1.5, "aria-hidden": true } as const;

export default function Paticka() {
  const rok = new Date().getFullYear();
  return (
    <footer className={styles.paticka}>
      <div className="obal">
        <div className={styles.sloupce}>
          <section>
            <h2>{urad.nazev}</h2>
            <p>
              <MapPin {...ikona} />
              {urad.adresa}
            </p>
            <p>
              <Building {...ikona} />
              IČO {urad.ico}
            </p>
          </section>
          <section>
            <h2>Úřední hodiny</h2>
            <p>
              <Clock {...ikona} />
              {urad.uredniHodiny}
            </p>
          </section>
          <section>
            <h2>Kontakty</h2>
            <p>
              <Phone {...ikona} />
              <a href={odkazTelefon(urad.telefon)}>{urad.telefon}</a>
            </p>
            <p>
              <Mail {...ikona} />
              <a href={`mailto:${urad.email}`}>{urad.email}</a>
            </p>
          </section>
          <section>
            <h2>Užitečné odkazy</h2>
            <p>
              <ChevronRight {...ikona} />
              <Link href="/prohlaseni-o-pristupnosti/">Prohlášení o přístupnosti</Link>
            </p>
            <p>
              <ChevronRight {...ikona} />
              <Link href="/obecni-urad/povinne-informace/gdpr/">Ochrana osobních údajů</Link>
            </p>
          </section>
        </div>
        <div className={styles.spodniRadek}>
          <span>© {rok} Obec Holenice</span>
          <Link className={styles.admin} href="/admin/">
            <Lock size={16} strokeWidth={1.5} aria-hidden="true" />
            Administrace
          </Link>
        </div>
      </div>
    </footer>
  );
}
