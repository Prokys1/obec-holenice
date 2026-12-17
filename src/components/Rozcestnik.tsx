import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { PolozkaMenu } from "@/data/navigace";
import styles from "./Rozcestnik.module.css";

type Vlastnosti = { polozky: PolozkaMenu[] };

export default function Rozcestnik({ polozky }: Vlastnosti) {
  return (
    <ul className={`${styles.rozcestnik} seznam-bez-odrazek`}>
      {polozky.map((p) => (
        <li key={p.odkaz + p.nazev}>
          <Link className="karta" href={p.odkaz}>
            <span>{p.nazev}</span>
            <ChevronRight size={20} strokeWidth={1.5} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
