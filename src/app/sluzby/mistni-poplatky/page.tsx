import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import SouborKeStazeni from "@/components/SouborKeStazeni";
import InfoPanel from "@/components/InfoPanel";
import { formulareMistniPoplatky } from "@/data/dokumenty";

export const metadata: Metadata = { title: "Místní poplatky" };

export default function StrankaMistniPoplatky() {
  return (
    <StrankaSMenu titulek="Místní poplatky" drobecky={[{ nazev: "Služby", odkaz: "/sluzby/" }, { nazev: "Místní poplatky" }]} sekce="Služby">
      <section aria-labelledby="nadpis-formulare">
        <h2 id="nadpis-formulare">Formuláře k místním poplatkům</h2>
        <div className="karty-pod-sebou">
          {formulareMistniPoplatky.map((s) => (
            <SouborKeStazeni key={s.nazev} soubor={s} />
          ))}
        </div>
      </section>

      <InfoPanel nadpis="Máte dotaz k poplatkům?" />
    </StrankaSMenu>
  );
}
