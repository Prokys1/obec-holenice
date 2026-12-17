import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import Rozcestnik from "@/components/Rozcestnik";
import { najitSekci } from "@/data/navigace";

export const metadata: Metadata = { title: "Obec" };

export default function StrankaObec() {
  const sekce = najitSekci("Obec");
  return (
    <StrankaSMenu titulek="Obec" drobecky={[{ nazev: "Obec" }]} sekce="Obec">
      <Rozcestnik polozky={sekce?.polozky ?? []} />
    </StrankaSMenu>
  );
}
