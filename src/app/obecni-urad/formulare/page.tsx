import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import SouborKeStazeni from "@/components/SouborKeStazeni";
import InfoPanel from "@/components/InfoPanel";
import { formulareMistniPoplatky, formulareOstatni } from "@/data/dokumenty";

export const metadata: Metadata = { title: "Formuláře" };

export default function StrankaFormulare() {
  return (
    <StrankaSMenu
      titulek="Formuláře"
      uvodniText="Formuláře ke stažení. Vyplněný formulář můžete doručit na obecní úřad osobně, poštou nebo přes elektronickou podatelnu."
      drobecky={[{ nazev: "Obecní úřad", odkaz: "/obecni-urad/" }, { nazev: "Formuláře" }]}
      sekce="Obecní úřad"
    >
      <section aria-labelledby="nadpis-poplatky">
        <h2 id="nadpis-poplatky">Místní poplatky</h2>
        <div className="karty-pod-sebou">
          {formulareMistniPoplatky.map((s) => (
            <SouborKeStazeni key={s.nazev} soubor={s} />
          ))}
        </div>
      </section>

      <section aria-label="Ostatní formuláře">
        <div className="karty-pod-sebou">
          {formulareOstatni.map((s) => (
            <SouborKeStazeni key={s.nazev} soubor={s} />
          ))}
        </div>
      </section>

      <InfoPanel nadpis="Potřebujete s formulářem poradit?" />
    </StrankaSMenu>
  );
}
