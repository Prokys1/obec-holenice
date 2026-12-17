import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import SeznamAktualit from "@/components/SeznamAktualit";
import { aktualitySerazene, kategorieAktualit } from "@/data/aktuality";
import { rokZData } from "@/lib/datum";

export const metadata: Metadata = { title: "Aktuality" };

export default function StrankaAktuality() {
  const aktuality = aktualitySerazene();
  const roky = [...new Set(aktuality.map((a) => rokZData(a.datum)))].sort((a, b) => b - a);
  return (
    <StrankaSMenu
      titulek="Aktuality"
      uvodniText="Novinky a zprávy z obce Holenice"
      drobecky={[{ nazev: "Obec", odkaz: "/obec/" }, { nazev: "Aktuality" }]}
      sekce="Obec"
    >
      <SeznamAktualit aktuality={aktuality} kategorie={kategorieAktualit} roky={roky} />
    </StrankaSMenu>
  );
}
