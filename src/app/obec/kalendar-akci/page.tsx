import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import PolozkaAkce from "@/components/PolozkaAkce";
import PrazdnyStav from "@/components/PrazdnyStav";
import { nadchazejiciAkce, probehleAkce } from "@/data/akce";

export const metadata: Metadata = { title: "Kalendář akcí" };

export default function StrankaKalendarAkci() {
  const nadchazejici = nadchazejiciAkce();
  const probehle = probehleAkce();
  return (
    <StrankaSMenu titulek="Kalendář akcí" drobecky={[{ nazev: "Obec", odkaz: "/obec/" }, { nazev: "Kalendář akcí" }]} sekce="Obec">
      <section aria-labelledby="nadpis-nadchazejici">
        <h2 id="nadpis-nadchazejici">Nadcházející akce</h2>
        {nadchazejici.length > 0 ? (
          <div className="karty-pod-sebou">
            {nadchazejici.map((a) => (
              <PolozkaAkce key={a.nazev + a.datum} akce={a} />
            ))}
          </div>
        ) : (
          <PrazdnyStav text="Momentálně nejsou naplánované žádné akce." />
        )}
      </section>

      <section aria-labelledby="nadpis-probehle">
        <h2 id="nadpis-probehle">Proběhlé akce</h2>
        <div className="karty-pod-sebou">
          {probehle.map((a) => (
            <PolozkaAkce key={a.nazev + a.datum} akce={a} probehla />
          ))}
        </div>
      </section>
    </StrankaSMenu>
  );
}
