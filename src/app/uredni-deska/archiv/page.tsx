import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import DeskaObsah from "@/components/DeskaObsah";

export const metadata: Metadata = { title: "Archiv úřední desky" };

export default function StrankaArchivDesky() {
  return (
    <StrankaSMenu
      titulek="Elektronická úřední deska"
      uvodniText="Archiv dokumentů, které už byly z úřední desky sejmuty."
      drobecky={[
        { nazev: "Obecní úřad", odkaz: "/obecni-urad/" },
        { nazev: "Elektronická úřední deska", odkaz: "/uredni-deska/" },
        { nazev: "Archiv" },
      ]}
      sekce="Obecní úřad"
    >
      <DeskaObsah archiv />
    </StrankaSMenu>
  );
}
