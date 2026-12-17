import Link from "next/link";
import { ArrowRight, ClipboardList, FileText, Phone, Trash, Wallet } from "lucide-react";
import KartaAktuality from "@/components/KartaAktuality";
import PolozkaAkce from "@/components/PolozkaAkce";
import { zakladniUdaje } from "@/data/obec";
import { aktualniDokumenty } from "@/data/deska";
import { aktualityNaUvod } from "@/data/aktuality";
import { nadchazejiciAkce } from "@/data/akce";
import { formatDatum, jeNove } from "@/lib/datum";
import { srcSetFotky } from "@/lib/obrazky";
import styles from "./page.module.css";

const rychleOdkazy = [
  { nazev: "Úřední deska", odkaz: "/uredni-deska/", Ikona: ClipboardList },
  { nazev: "Svoz odpadu", odkaz: "/sluzby/svoz-odpadu/", Ikona: Trash },
  { nazev: "Místní poplatky", odkaz: "/sluzby/mistni-poplatky/", Ikona: Wallet },
  { nazev: "Kontakty", odkaz: "/kontakty/", Ikona: Phone },
];

const widgetPocasi = `<!doctype html><html lang="cs"><head><meta charset="utf-8"><style>body{margin:0;font-family:Roboto,Arial,sans-serif;font-size:16px;display:flex;justify-content:center}div.widget{display:flow-root}@media (min-width:440px){div.widget{zoom:1.4}}</style></head><body><div class="widget"><script src="https://www.in-pocasi.cz/pocasi-na-web/pocasi-na-web.php?typ=modern&layout=pruh&region=5&barva-den=2F6DB5&barva-teplota=1E3557&dni=5"></script></div></body></html>`;

export default function UvodniStranka() {
  const dokumenty = aktualniDokumenty().slice(0, 3);
  const akce = nadchazejiciAkce().slice(0, 3);
  return (
    <>
      <section className={styles.uvod}>
        <img src="/obrazky/letecky-snimek.webp" srcSet={srcSetFotky("/obrazky/letecky-snimek.webp")} sizes="100vw" alt="" width={1920} height={1281} fetchPriority="high" />
        <div className={`${styles.uvodText} obal`}>
          <h1>Vítejte v obci Holenice</h1>
          <div className={styles.tlacitka}>
            <Link className="tlacitko tlacitko--bile" href="/uredni-deska/">
              Úřední deska
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <Link className="tlacitko tlacitko--pruhledne" href="/kontakty/">
              Kontakty na úřad
            </Link>
          </div>
        </div>
      </section>

      <div className={`${styles.obsah} obal`}>
        <div className={styles.obecADeska}>
          <section className={`karta ${styles.zakladniUdaje}`} aria-labelledby="nadpis-obec">
            <h2 id="nadpis-obec" className="vizualne-skryte">
              Obec Holenice v číslech
            </h2>
            <dl>
              {zakladniUdaje.map((u) => (
                <div key={u.popis} className={styles.udaj}>
                  <dt>{u.popis}</dt>
                  <dd>{u.hodnota}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className={`karta ${styles.deska}`} aria-labelledby="nadpis-deska">
            <h2 id="nadpis-deska">
              <ClipboardList size={28} strokeWidth={1.5} aria-hidden="true" />
              Úřední deska
            </h2>
            <ul className="seznam-bez-odrazek">
              {dokumenty.map((d) => (
                <li key={d.nazev + d.vyveseno} className={styles.dokument}>
                  <span className="ikona-ctverec">
                    <FileText size={20} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <div>
                    <p className={styles.meta}>
                      {jeNove(d.vyveseno) && <span className="stitek-nove">Nové</span>}
                      <span>Vyvěšeno {formatDatum(d.vyveseno)}</span>
                    </p>
                    <p className={styles.nazev}>{d.nazev}</p>
                  </div>
                </li>
              ))}
            </ul>
            <Link className="tlacitko" href="/uredni-deska/#obsah">
              Celá úřední deska
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </section>
        </div>

        <section aria-labelledby="nadpis-rychle">
          <h2 id="nadpis-rychle">Co hledáte nejčastěji</h2>
          <ul className={`${styles.dlazdice} seznam-bez-odrazek`}>
            {rychleOdkazy.map(({ nazev, odkaz, Ikona }) => (
              <li key={odkaz}>
                <Link className={`${styles.dlazdiceOdkaz} karta`} href={odkaz}>
                  <span className="ikona-kruh">
                    <Ikona size={28} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span>{nazev}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="nadpis-akce">
          <div className="nadpis-sekce">
            <h2 id="nadpis-akce">Kalendář akcí</h2>
            <Link className="odkaz-sipka" href="/obec/kalendar-akci/">
              Všechny akce
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
          {akce.length > 0 ? (
            <div className={styles.akce}>
              {akce.map((a) => (
                <PolozkaAkce key={a.nazev + a.datum} akce={a} />
              ))}
            </div>
          ) : (
            <p className={`karta ${styles.prazdne}`}>Momentálně nejsou naplánované žádné akce.</p>
          )}
        </section>

        <section aria-labelledby="nadpis-aktuality">
          <div className="nadpis-sekce">
            <h2 id="nadpis-aktuality">Aktuality</h2>
            <Link className="odkaz-sipka" href="/aktuality/">
              Všechny aktuality
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
          <div className={styles.kartyAktualit}>
            {aktualityNaUvod().map((a) => (
              <KartaAktuality key={a.slug} aktualita={a} />
            ))}
          </div>
        </section>

        <section className={styles.uzitecne} aria-labelledby="nadpis-uzitecne">
          <h2 id="nadpis-uzitecne" className="vizualne-skryte">
            Užitečné informace
          </h2>
          <div className={`karta ${styles.uzitecneKarta} ${styles.pocasi}`}>
            <h3>Předpověď počasí</h3>
            <iframe
              className={styles.pocasiRamecek}
              title="Předpověď počasí pro Liberecký kraj na 5 dní"
              srcDoc={widgetPocasi}
              sandbox="allow-scripts"
              loading="lazy"
            />
            <a className={styles.poznamka} href="https://www.in-pocasi.cz/" rel="noopener">
              Liberecký kraj · předpověď In-počasí
            </a>
          </div>
          <Link className={`karta ${styles.uzitecneKarta}`} href="/sluzby/czechpoint/">
            <h3>Czech POINT</h3>
            <img src="/obrazky/logo-czechpoint.png" alt="Logo Czech POINT" width={140} height={80} loading="lazy" />
          </Link>
          <a className={`karta ${styles.uzitecneKarta}`} href="https://www.kraj-lbc.cz/" rel="noopener">
            <h3>Magazín KRAJ</h3>
            <img src="/obrazky/logo-magazin-kraj.png" alt="Logo Magazínu KRAJ" width={297} height={157} loading="lazy" />
          </a>
        </section>

        <section aria-labelledby="nadpis-projekty">
          <h2 id="nadpis-projekty">Projekty podpořené Libereckým krajem</h2>
          <div className={styles.projekty}>
            <article className={`karta ${styles.projekt}`}>
              <h3>Výměna oken</h3>
              <p>
                V roce 2025 jsme realizovali projekt „Výměna oken v objektu obecního úřadu“. Předmětem projektu byla výměna 26 ks oken v budově obecního úřadu Holenice. Celkové náklady dosáhly hodnoty
                690.479,- Kč, z toho Liberecký kraj poskytl dotaci ve výši 345.240,- Kč.
              </p>
              <img src="/obrazky/logo-lk.png" alt="Logo Libereckého kraje" width={180} height={70} loading="lazy" />
            </article>
            <article className={`karta ${styles.projekt}`}>
              <h3>Obnova prostoru pro kulturní zázemí obce</h3>
              <p>V letech 2025–2026 obec Holenice realizovala projekt „Obnova prostoru pro kulturní zázemí obce Holenice“, který byl podpořen z rozpočtu Libereckého kraje dotací ve výši 163 000,- Kč.</p>
              <img src="/obrazky/logo-lk.png" alt="Logo Libereckého kraje" width={180} height={70} loading="lazy" />
            </article>
          </div>
        </section>
      </div>
    </>
  );
}
