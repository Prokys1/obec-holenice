import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import Rozcestnik from "@/components/Rozcestnik";
import { najitSekci } from "@/data/navigace";

export const metadata: Metadata = { title: "Zastupitelstvo obce" };

export default function StrankaZastupitelstvo() {
  const zastupitelstvo = najitSekci("Obecní úřad")?.polozky?.find((p) => p.nazev === "Zastupitelstvo obce");
  return (
    <StrankaSMenu titulek="Zastupitelstvo obce" drobecky={[{ nazev: "Obecní úřad", odkaz: "/obecni-urad/" }, { nazev: "Zastupitelstvo obce" }]} sekce="Obecní úřad">
      <Rozcestnik polozky={zastupitelstvo?.podpolozky ?? []} />
    </StrankaSMenu>
  );
}
