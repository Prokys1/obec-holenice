import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import DokumentyKategorie from "@/components/DokumentyKategorie";

export const metadata: Metadata = { title: "Mikroregion Tábor" };

export default function StrankaMikroregion() {
  return (
    <StrankaSMenu
      titulek="Mikroregion Tábor"
      uvodniText="Obec Holenice je členem dobrovolného svazku obcí Mikroregion Tábor."
      drobecky={[{ nazev: "Obecní úřad", odkaz: "/obecni-urad/" }, { nazev: "Mikroregion Tábor" }]}
      sekce="Obecní úřad"
    >
      <section aria-labelledby="nadpis-mikroregion">
        <h2 id="nadpis-mikroregion">Dokumenty mikroregionu</h2>
        <DokumentyKategorie kategorie="Mikroregion Tábor" id="mikroregion" popisek="Dokumenty Mikroregionu Tábor" oznacitNove />
      </section>
    </StrankaSMenu>
  );
}
