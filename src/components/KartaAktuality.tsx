import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import PodporaLK from "./PodporaLK";
import type { Aktualita } from "@/data/aktuality";
import { srcSetFotky } from "@/lib/obrazky";
import styles from "./KartaAktuality.module.css";

type Vlastnosti = {
  aktualita: Aktualita;
  urovenNadpisu?: "h2" | "h3";
};

export default function KartaAktuality({ aktualita, urovenNadpisu = "h3" }: Vlastnosti) {
  const Nadpis = urovenNadpisu;
  const odkaz = `/aktuality/${aktualita.slug}/`;
  return (
    <article className={`${styles.kartaAktuality} karta`}>
      <img src={aktualita.foto.soubor} srcSet={srcSetFotky(aktualita.foto.soubor)} sizes="(min-width: 1001px) 400px, (min-width: 761px) 50vw, 100vw" alt={aktualita.foto.popis} width={384} height={191} loading="lazy" />
      <div className={styles.text}>
        <p className="datum-s-ikonou">
          <Calendar size={16} strokeWidth={1.5} aria-hidden="true" />
          <span>{aktualita.datumText}</span>
        </p>
        <Nadpis className={styles.nazev}>
          <Link href={odkaz}>{aktualita.nazev}</Link>
        </Nadpis>
        <p className={styles.perex}>{aktualita.perex}</p>
        {aktualita.podporaLK && <PodporaLK />}
        <span className="odkaz-sipka" aria-hidden="true">
          Číst dál
          <ArrowRight size={18} strokeWidth={1.5} />
        </span>
      </div>
    </article>
  );
}
