import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import KartaOsoby from "@/components/KartaOsoby";
import SouborKeStazeni from "@/components/SouborKeStazeni";
import { poverenecGDPR } from "@/data/obec";
import { dokumentyGDPR } from "@/data/dokumenty";

export const metadata: Metadata = { title: "Ochrana osobních údajů (GDPR)" };

export default function StrankaGDPR() {
  return (
    <StrankaSMenu
      titulek="Ochrana osobních údajů (GDPR)"
      drobecky={[
        { nazev: "Obecní úřad", odkaz: "/obecni-urad/" },
        { nazev: "Povinné informace a zákony", odkaz: "/obecni-urad/povinne-informace/" },
        { nazev: "GDPR" },
      ]}
      sekce="Obecní úřad"
    >
      <section aria-labelledby="nadpis-poverenec">
        <h2 id="nadpis-poverenec">Pověřenec pro ochranu osobních údajů</h2>
        <div style={{ maxWidth: 560 }}>
          <KartaOsoby osoba={poverenecGDPR} />
        </div>
      </section>

      <section aria-labelledby="nadpis-dokumenty">
        <h2 id="nadpis-dokumenty">Dokumenty</h2>
        <div className="karty-pod-sebou">
          {dokumentyGDPR.map((s) => (
            <SouborKeStazeni key={s.nazev} soubor={s} />
          ))}
        </div>
      </section>
    </StrankaSMenu>
  );
}
