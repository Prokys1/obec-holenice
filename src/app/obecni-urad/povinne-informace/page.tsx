import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import TabulkaUdaju from "@/components/TabulkaUdaju";
import { povinneInformace } from "@/data/informace";

export const metadata: Metadata = { title: "Povinně zveřejňované informace" };

export default function StrankaPovinneInformace() {
  return (
    <StrankaSMenu
      titulek="Povinně zveřejňované informace"
      uvodniText="Povinně zveřejňované informace podle vyhlášky č. 442/2006 Sb., která stanoví strukturu informací zveřejňovaných o povinném subjektu dle § 5 odst. 1 a 2 zákona č. 106/1999 Sb., o svobodném přístupu k informacím, ve znění pozdějších předpisů."
      drobecky={[{ nazev: "Obecní úřad", odkaz: "/obecni-urad/" }, { nazev: "Povinné informace a zákony" }]}
      sekce="Obecní úřad"
    >
      <TabulkaUdaju udaje={povinneInformace} sirkaPopisu={300} popisek="Povinně zveřejňované informace" />
    </StrankaSMenu>
  );
}
