import { FileText } from "lucide-react";
import styles from "./PrazdnyStav.module.css";

type Vlastnosti = { text?: string };

export default function PrazdnyStav({ text = "Databáze momentálně neobsahuje žádnou položku." }: Vlastnosti) {
  return (
    <p className={`${styles.prazdnyStav} karta`}>
      <FileText size={24} strokeWidth={1.5} aria-hidden="true" />
      {text}
    </p>
  );
}
