import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import DokumentyKategorie from "@/components/DokumentyKategorie";

export const metadata: Metadata = { title: "Rozpočty obce" };

export default function StrankaRozpocty() {
  return (
    <StrankaSMenu
      titulek="Rozpočty obce"
      uvodniText="Rozpočty, rozpočtová opatření a střednědobé výhledy rozpočtu obce Holenice."
      drobecky={[
        { nazev: "Obecní úřad", odkaz: "/obecni-urad/" },
        { nazev: "Elektronická úřední deska", odkaz: "/uredni-deska/" },
        { nazev: "Rozpočty obce" },
      ]}
      sekce="Obecní úřad"
    >
      <DokumentyKategorie kategorie="Rozpočet obce" id="tabulka-rozpoctu" popisek="Rozpočty obce" />
    </StrankaSMenu>
  );
}
