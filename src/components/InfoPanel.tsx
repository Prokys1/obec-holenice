import { Phone } from "lucide-react";
import { urad } from "@/data/navigace";
import styles from "./InfoPanel.module.css";

type Vlastnosti = {
  nadpis: string;
  text?: string;
};

export default function InfoPanel({ nadpis, text = `${urad.nazev} · ${urad.telefon} · ${urad.email}` }: Vlastnosti) {
  return (
    <aside className={styles.infoPanel} aria-label="Kontakt na úřad">
      <Phone size={24} strokeWidth={1.5} aria-hidden="true" />
      <div>
        <p className={styles.nadpis}>{nadpis}</p>
        <p>{text}</p>
      </div>
    </aside>
  );
}
