import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar } from "lucide-react";
import StrankaSMenu from "@/components/StrankaSMenu";
import PodporaLK from "@/components/PodporaLK";
import TlacitkoSdilet from "@/components/TlacitkoSdilet";
import { aktuality, dalsiAktuality, najitAktualitu } from "@/data/aktuality";
import { srcSetFotky } from "@/lib/obrazky";
import styles from "./page.module.css";

type Vlastnosti = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return aktuality.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Vlastnosti): Promise<Metadata> {
  const { slug } = await params;
  const aktualita = najitAktualitu(slug);
  return aktualita ? { title: aktualita.nazev, description: aktualita.perex } : {};
}

export default async function DetailAktuality({ params }: Vlastnosti) {
  const { slug } = await params;
  const aktualita = najitAktualitu(slug);
  if (!aktualita) notFound();
  const dalsi = dalsiAktuality(aktualita.slug);
  const uvod = aktualita.uvod ?? aktualita.perexUvod ?? aktualita.perex;

  return (
    <StrankaSMenu
      titulek={aktualita.nazev}
      drobecky={[{ nazev: "Obec", odkaz: "/obec/" }, { nazev: "Aktuality", odkaz: "/aktuality/" }, { nazev: aktualita.nazev }]}
      sekce="Obec"
      nadNadpisem={
        <p className={styles.meta}>
          <span className={styles.kategorie}>{aktualita.kategorie}</span>
          <span className="datum-s-ikonou">
            <Calendar size={16} strokeWidth={1.5} aria-hidden="true" />
            Publikováno {aktualita.datumText}
          </span>
        </p>
      }
      podMenu={
        <aside className={`${styles.dalsi} karta`} aria-labelledby="nadpis-dalsi">
          <h2 id="nadpis-dalsi">Další aktuality</h2>
          <ul className="seznam-bez-odrazek">
            {dalsi.map((a) => (
              <li key={a.slug}>
                <span>{a.datumText}</span>
                <Link href={`/aktuality/${a.slug}/`}>{a.nazev}</Link>
              </li>
            ))}
          </ul>
        </aside>
      }
    >
      <article className={styles.clanek}>
        <p className={styles.perex}>{uvod}</p>
        <figure>
          <img src={aktualita.foto.soubor} srcSet={srcSetFotky(aktualita.foto.soubor)} sizes="(min-width: 1001px) 882px, 100vw" alt={aktualita.foto.popis} width={882} height={450} />
          {aktualita.popisFotky && <figcaption>{aktualita.popisFotky}</figcaption>}
        </figure>
        {aktualita.odstavce?.map((o) => (
          <p key={o}>{o}</p>
        ))}
        {aktualita.podporaLK && <PodporaLK siroky />}

        {aktualita.galerie && (
          <section aria-labelledby="nadpis-galerie">
            <h2 id="nadpis-galerie">Fotogalerie</h2>
            <div className={styles.galerie}>
              {aktualita.galerie.map((f) => (
                <a key={f.soubor} href={f.soubor}>
                  <img src={f.soubor} srcSet={srcSetFotky(f.soubor)} sizes="(min-width: 761px) 283px, 50vw" alt={f.popis} width={283} height={160} loading="lazy" />
                </a>
              ))}
            </div>
          </section>
        )}

        <div className={styles.akce}>
          <Link className="tlacitko tlacitko--obrys" href="/aktuality/">
            <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" />
            Zpět na aktuality
          </Link>
          <TlacitkoSdilet />
        </div>
      </article>
    </StrankaSMenu>
  );
}
