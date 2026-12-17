import Link from "next/link";
import { Archive, ClipboardList } from "lucide-react";
import FiltrovaneDokumenty from "./FiltrovaneDokumenty";
import type { RadekDokumentu } from "./TabulkaDokumentu";
import { aktualniDokumenty, archivDokumentu, kategorieDokumentu, rokyDokumentu } from "@/data/deska";
import { jeNove } from "@/lib/datum";
import styles from "./DeskaObsah.module.css";

type Vlastnosti = { archiv?: boolean };

export default function DeskaObsah({ archiv = false }: Vlastnosti) {
  const dokumenty = archiv ? archivDokumentu() : aktualniDokumenty();
  const radky: RadekDokumentu[] = dokumenty.map((d) => ({
    nazev: d.nazev,
    kategorie: d.kategorie,
    datum: d.vyveseno,
    sejmuti: d.sejmuti,
    odkaz: d.soubor,
    nove: !archiv && jeNove(d.vyveseno),
  }));
  return (
    <>
      <nav className={styles.zalozky} aria-label="Části úřední desky">
        <Link href="/uredni-deska/" className={!archiv ? styles.aktivni : ""} aria-current={!archiv ? "page" : undefined}>
          <ClipboardList size={20} strokeWidth={1.5} aria-hidden="true" />
          Aktuální dokumenty
        </Link>
        <Link href="/uredni-deska/archiv/" className={archiv ? styles.aktivni : ""} aria-current={archiv ? "page" : undefined}>
          <Archive size={20} strokeWidth={1.5} aria-hidden="true" />
          Archiv
        </Link>
      </nav>

      {dokumenty.length > 0 ? (
        <FiltrovaneDokumenty
          id="deska"
          radky={radky}
          kategorie={kategorieDokumentu(dokumenty)}
          roky={rokyDokumentu(dokumenty)}
          hledatPopisek="Hledat v dokumentech…"
          sKategorii
          popisek={archiv ? "Archiv úřední desky" : "Aktuálně vyvěšené dokumenty"}
        />
      ) : (
        <p className={`karta ${styles.prazdne}`}>Na úřední desce není momentálně vyvěšen žádný dokument.</p>
      )}

      {!archiv && (
        <Link className={`odkaz-sipka ${styles.doArchivu}`} href="/uredni-deska/archiv/">
          <Archive size={18} strokeWidth={1.5} aria-hidden="true" />
          Přejít do archivu
        </Link>
      )}
    </>
  );
}
