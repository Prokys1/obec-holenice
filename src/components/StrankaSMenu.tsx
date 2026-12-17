import type { ReactNode } from "react";
import BocniMenu from "./BocniMenu";
import Drobecky, { type Drobek } from "./Drobecky";
import styles from "./StrankaSMenu.module.css";

type Vlastnosti = {
  titulek: string;
  drobecky: Drobek[];
  sekce?: string;
  uvodniText?: string;
  nadNadpisem?: ReactNode;
  podMenu?: ReactNode;
  children: ReactNode;
};

export default function StrankaSMenu({ titulek, drobecky, sekce, uvodniText, nadNadpisem, podMenu, children }: Vlastnosti) {
  return (
    <div className={`${styles.stranka} obal`}>
      <Drobecky polozky={drobecky} />
      <div className={`${styles.sloupce} ${sekce ? "" : styles.bezMenu}`}>
        {sekce && (
          <aside className={styles.levySloupec} aria-label="Menu sekce">
            <BocniMenu sekce={sekce} />
            {podMenu}
          </aside>
        )}
        <div className={styles.obsahStranky}>
          <header className={styles.hlavickaStranky}>
            {nadNadpisem}
            <h1>{titulek}</h1>
            {uvodniText && <p className="uvodni-text">{uvodniText}</p>}
          </header>
          {children}
        </div>
      </div>
    </div>
  );
}
