import type { Metadata } from "next";
import StrankaSMenu from "@/components/StrankaSMenu";
import TabulkaUdaju from "@/components/TabulkaUdaju";
import FormularPodatelny from "@/components/FormularPodatelny";
import InfoPanel from "@/components/InfoPanel";
import { podatelnaEmail, podatelnaPosta } from "@/data/informace";
import { urad } from "@/data/navigace";
import styles from "./page.module.css";

export const metadata: Metadata = { title: "Elektronická podatelna" };

export default function StrankaPodatelna() {
  return (
    <StrankaSMenu
      titulek="Elektronická podatelna"
      uvodniText="Podání můžete obecnímu úřadu zaslat e-mailem s elektronickým podpisem, formulářem bez podpisu, poštou nebo ho doručit osobně."
      drobecky={[{ nazev: "Obecní úřad", odkaz: "/obecni-urad/" }, { nazev: "Elektronická podatelna" }]}
      sekce="Obecní úřad"
    >
      <section className={styles.sekce} aria-labelledby="nadpis-email">
        <h2 id="nadpis-email">Podání e-mailem s elektronickým podpisem</h2>
        <p>Na uvedený e-mail můžete obecnímu úřadu zaslat datovou zprávu. Uveďte prosím své jméno, příjmení a doručovací adresu. Pokud jednáte za firmu nebo organizaci, připojte její název a IČO.</p>
        <TabulkaUdaju udaje={podatelnaEmail} />
      </section>

      <section className={styles.sekce} aria-labelledby="nadpis-formular">
        <h2 id="nadpis-formular">Formulář bez elektronického podpisu</h2>
        <p>Formulářem můžete obecnímu úřadu poslat dotaz nebo žádost bez přílohy a elektronického podpisu. Podat ho můžete kdykoliv, přijetí potvrdíme následující úřední den podatelny.</p>
        <FormularPodatelny />
      </section>

      <section className={styles.sekce} aria-labelledby="nadpis-posta">
        <h2 id="nadpis-posta">Doručení poštou nebo osobně</h2>
        <p>Podání můžete zaslat poštou nebo doručit osobně na obecní úřad. Uveďte prosím své jméno, příjmení a doručovací adresu, případně název a IČO firmy nebo organizace.</p>
        <TabulkaUdaju udaje={podatelnaPosta} />
      </section>

      <InfoPanel nadpis="Dotazy k provozu podatelny" text={`${urad.email} · ${urad.telefon}, ${urad.telefonPevny} · ${urad.adresa}`} />
    </StrankaSMenu>
  );
}
