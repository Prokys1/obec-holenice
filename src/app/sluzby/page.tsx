import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import Rozcestnik from "@/components/Rozcestnik";
import { najitSekci } from "@/data/navigace";

export const metadata: Metadata = { title: "Služby" };

export default function StrankaSluzby() {
  const sekce = najitSekci("Služby");
  return (
    <StrankaSMenu titulek="Služby" drobecky={[{ nazev: "Služby" }]} sekce="Služby">
      <Rozcestnik polozky={sekce?.polozky ?? []} />
    </StrankaSMenu>
  );
}
