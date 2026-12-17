import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import Zalozky from "@/components/Zalozky";
import DokumentyKategorie from "@/components/DokumentyKategorie";
import PrazdnyStav from "@/components/PrazdnyStav";

export const metadata: Metadata = { title: "Závěrečné účty obce" };

export default function StrankaZaverecneUcty() {
  return (
    <StrankaSMenu
      titulek="Závěrečné účty obce"
      uvodniText="Závěrečné účty, zprávy o kontrole hospodaření a účetní závěrky obce Holenice."
      drobecky={[
        { nazev: "Obecní úřad", odkaz: "/obecni-urad/" },
        { nazev: "Elektronická úřední deska", odkaz: "/uredni-deska/" },
        { nazev: "Závěrečné účty obce" },
      ]}
      sekce="Obecní úřad"
    >
      <Zalozky
        popisek="Druh dokumentů"
        zalozky={[
          { id: "ucty", nazev: "Závěrečné účty", obsah: <DokumentyKategorie kategorie="Závěrečný účet" id="tabulka-uctu" popisek="Závěrečné účty obce" /> },
          { id: "zaverky", nazev: "Účetní závěrky", obsah: <PrazdnyStav /> },
        ]}
      />
    </StrankaSMenu>
  );
}
