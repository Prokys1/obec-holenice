import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import PrazdnyStav from "@/components/PrazdnyStav";

export const metadata: Metadata = { title: "Otázky a odpovědi" };

export default function StrankaOtazkyAOdpovedi() {
  return (
    <StrankaSMenu
      titulek="Otázky a odpovědi"
      uvodniText="Odpovědi na žádosti o informace podle zákona č. 106/1999 Sb., o svobodném přístupu k informacím."
      drobecky={[
        { nazev: "Obecní úřad", odkaz: "/obecni-urad/" },
        { nazev: "Povinné informace a zákony", odkaz: "/obecni-urad/povinne-informace/" },
        { nazev: "Otázky a odpovědi" },
      ]}
      sekce="Obecní úřad"
    >
      <PrazdnyStav />
    </StrankaSMenu>
  );
}
