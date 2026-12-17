import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import DeskaObsah from "@/components/DeskaObsah";

export const metadata: Metadata = { title: "Elektronická úřední deska" };

export default function StrankaUredniDeska() {
  return (
    <StrankaSMenu
      titulek="Elektronická úřední deska"
      drobecky={[{ nazev: "Obecní úřad", odkaz: "/obecni-urad/" }, { nazev: "Elektronická úřední deska" }]}
      sekce="Obecní úřad"
    >
      <DeskaObsah />
    </StrankaSMenu>
  );
}
