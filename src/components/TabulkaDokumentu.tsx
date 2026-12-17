import { ArrowDown, Download, FileText } from "lucide-react";
import { formatDatum } from "@/lib/datum";
import styles from "./TabulkaDokumentu.module.css";

export interface RadekDokumentu {
  nazev: string;
  datum: string;
  kategorie?: string;
  sejmuti?: string;
  odkaz?: string;
  nove?: boolean;
}

type Vlastnosti = {
  radky: RadekDokumentu[];
  popisekData?: string;
  sKategorii?: boolean;
  seSejmutim?: boolean;
  popisek: string;
  prazdnyText?: string;
};

export default function TabulkaDokumentu({
  radky,
  popisekData = "Vyvěšeno",
  sKategorii = false,
  seSejmutim = true,
  popisek,
  prazdnyText = "Zadaným filtrům neodpovídá žádný dokument.",
}: Vlastnosti) {
  return (
    <div className={`${styles.obalTabulky} karta`}>
      <table className={styles.tabulka}>
        <caption className="vizualne-skryte">{popisek}</caption>
        <thead>
          <tr>
            <th scope="col">Název dokumentu</th>
            {sKategorii && <th scope="col">Kategorie</th>}
            <th scope="col">
              <span className={styles.razeni}>
                {popisekData}
                <ArrowDown size={16} strokeWidth={1.5} aria-hidden="true" />
              </span>
            </th>
            {seSejmutim && <th scope="col">Sejmutí</th>}
            <th scope="col">Soubor</th>
          </tr>
        </thead>
        <tbody>
          {radky.map((r) => (
            <tr key={`${r.nazev}-${r.datum}-${r.kategorie ?? ""}`}>
              <td className={styles.nazev}>
                <FileText size={20} strokeWidth={1.5} aria-hidden="true" />
                {r.nove && <span className="stitek-nove">Nové</span>}
                <span>{r.nazev}</span>
              </td>
              {sKategorii && <td data-popisek="Kategorie">{r.kategorie}</td>}
              <td data-popisek={popisekData}>{formatDatum(r.datum)}</td>
              {seSejmutim && <td data-popisek="Sejmutí">{r.sejmuti ? formatDatum(r.sejmuti) : "–"}</td>}
              <td>
                <a className={styles.stahnout} href={r.odkaz ?? "#"}>
                  <Download size={18} strokeWidth={1.5} aria-hidden="true" />
                  Stáhnout (PDF)
                  <span className="vizualne-skryte">: {r.nazev}</span>
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {radky.length === 0 && <p className={styles.zadnyVysledek}>{prazdnyText}</p>}
    </div>
  );
}
