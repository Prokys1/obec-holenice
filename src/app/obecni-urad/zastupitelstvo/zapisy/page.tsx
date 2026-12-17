import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import FiltrovaneDokumenty from "@/components/FiltrovaneDokumenty";
import { zapisyZastupitelstva } from "@/data/dokumenty";
import { rokZData } from "@/lib/datum";

export const metadata: Metadata = { title: "Zápisy a usnesení zastupitelstva" };

export default function StrankaZapisy() {
  const radky = zapisyZastupitelstva.map((z) => ({ nazev: z.nazev, datum: z.zverejneno }));
  const roky = [...new Set(radky.map((r) => rokZData(r.datum)))].sort((a, b) => b - a);
  return (
    <StrankaSMenu
      titulek="Zápisy a usnesení zastupitelstva"
      uvodniText="Zápisy ze zasedání zastupitelstva obce Holenice včetně přijatých usnesení."
      drobecky={[
        { nazev: "Obecní úřad", odkaz: "/obecni-urad/" },
        { nazev: "Zastupitelstvo obce", odkaz: "/obecni-urad/zastupitelstvo/" },
        { nazev: "Zápisy a usnesení ZO" },
      ]}
      sekce="Obecní úřad"
    >
      <FiltrovaneDokumenty id="zapisy" radky={radky} roky={roky} hledatPopisek="Hledat v zápisech…" popisekData="Zveřejněno" seSejmutim={false} popisek="Zápisy ze zasedání zastupitelstva" />
    </StrankaSMenu>
  );
}
