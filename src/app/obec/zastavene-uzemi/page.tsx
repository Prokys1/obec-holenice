import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import SouborKeStazeni from "@/components/SouborKeStazeni";
import { zastaveneUzemi } from "@/data/dokumenty";

export const metadata: Metadata = { title: "Zastavěné území" };

export default function StrankaZastaveneUzemi() {
  return (
    <StrankaSMenu
      titulek="Zastavěné území"
      uvodniText="Dokumenty k vymezení zastavěného území obce Holenice."
      drobecky={[{ nazev: "Obec", odkaz: "/obec/" }, { nazev: "Zastavěné území" }]}
      sekce="Obec"
    >
      {zastaveneUzemi.map((skupina, i) => (
        <section key={skupina.nadpis} aria-labelledby={`nadpis-uzemi-${i}`}>
          <h2 id={`nadpis-uzemi-${i}`}>{skupina.nadpis}</h2>
          <div className="karty-pod-sebou">
            {skupina.soubory.map((s) => (
              <SouborKeStazeni key={s.nazev} soubor={s} />
            ))}
          </div>
        </section>
      ))}
    </StrankaSMenu>
  );
}
