import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import Rozcestnik from "@/components/Rozcestnik";
import { najitSekci } from "@/data/navigace";

export const metadata: Metadata = { title: "Obecní úřad" };

export default function StrankaObecniUrad() {
  const sekce = najitSekci("Obecní úřad");
  return (
    <StrankaSMenu titulek="Obecní úřad" drobecky={[{ nazev: "Obecní úřad" }]} sekce="Obecní úřad">
      <Rozcestnik polozky={sekce?.polozky ?? []} />
    </StrankaSMenu>
  );
}
