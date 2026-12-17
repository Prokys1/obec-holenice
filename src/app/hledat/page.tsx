import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import Vyhledavani, { type PolozkaHledani } from "@/components/Vyhledavani";
import { vsechnyStranky } from "@/data/navigace";
import { aktualitySerazene } from "@/data/aktuality";

export const metadata: Metadata = { title: "Vyhledávání", description: "Vyhledávání na webu obce Holenice." };

type Vlastnosti = { searchParams: Promise<{ q?: string | string[] }> };

export default async function StrankaHledat({ searchParams }: Vlastnosti) {
  const { q } = await searchParams;
  const dotaz = (Array.isArray(q) ? q[0] : q) ?? "";
  const polozky: PolozkaHledani[] = [
    ...vsechnyStranky().map((s) => ({ nazev: s.nazev, odkaz: s.odkaz, druh: "Stránka", text: s.nazev })),
    ...aktualitySerazene().map((a) => ({ nazev: a.nazev, odkaz: `/aktuality/${a.slug}/`, druh: "Aktualita", text: `${a.nazev} ${a.perex}` })),
  ];
  return (
    <StrankaSMenu titulek="Vyhledávání" drobecky={[{ nazev: "Vyhledávání" }]}>
      <Vyhledavani key={dotaz} polozky={polozky} pocatecniDotaz={dotaz} />
    </StrankaSMenu>
  );
}
