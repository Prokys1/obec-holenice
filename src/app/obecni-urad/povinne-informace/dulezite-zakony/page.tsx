import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import TabulkaUdaju from "@/components/TabulkaUdaju";
import { dulezitezakony } from "@/data/informace";

export const metadata: Metadata = { title: "Důležité zákony" };

export default function StrankaDuleziteZakony() {
  return (
    <StrankaSMenu
      titulek="Důležité zákony"
      uvodniText="Obecní úřad se řídí především následujícími zákony."
      drobecky={[
        { nazev: "Obecní úřad", odkaz: "/obecni-urad/" },
        { nazev: "Povinné informace a zákony", odkaz: "/obecni-urad/povinne-informace/" },
        { nazev: "Důležité zákony" },
      ]}
      sekce="Obecní úřad"
    >
      {dulezitezakony.map((skupina, i) => (
        <section key={skupina.skupina} aria-labelledby={`nadpis-zakony-${i}`}>
          <h2 id={`nadpis-zakony-${i}`}>{skupina.skupina}</h2>
          <TabulkaUdaju udaje={skupina.zakony} sirkaPopisu={240} />
        </section>
      ))}
      <p style={{ margin: 0 }}>
        Úplná znění zákonů naleznete na portálu{" "}
        <a href="https://www.zakonyprolidi.cz/" rel="noopener">
          www.zakonyprolidi.cz
        </a>
      </p>
    </StrankaSMenu>
  );
}
