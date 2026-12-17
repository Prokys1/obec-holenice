import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import SeznamAlb from "@/components/SeznamAlb";
import { aktualitySerazene } from "@/data/aktuality";
import { rokZData } from "@/lib/datum";

export const metadata: Metadata = { title: "Fotogalerie" };

export default function StrankaFotogalerie() {
  const alba = aktualitySerazene();
  const roky = [...new Set(alba.map((a) => rokZData(a.datum)))].sort((a, b) => b - a);
  return (
    <StrankaSMenu
      titulek="Fotogalerie"
      uvodniText="Fotografie z akcí a událostí v obci Holenice."
      drobecky={[{ nazev: "Obec", odkaz: "/obec/" }, { nazev: "Fotogalerie" }]}
      sekce="Obec"
    >
      <SeznamAlb alba={alba} roky={roky} />
    </StrankaSMenu>
  );
}
