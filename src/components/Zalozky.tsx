"use client";

import { useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import styles from "./Zalozky.module.css";

export interface Zalozka {
  id: string;
  nazev: string;
  obsah: ReactNode;
}

type Vlastnosti = {
  zalozky: Zalozka[];
  popisek: string;
};

export default function Zalozky({ zalozky, popisek }: Vlastnosti) {
  const [vybrana, setVybrana] = useState(0);
  const tlacitka = useRef<(HTMLButtonElement | null)[]>([]);

  const klavesa = (udalost: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (udalost.key !== "ArrowRight" && udalost.key !== "ArrowLeft") return;
    const dalsi = (i + (udalost.key === "ArrowRight" ? 1 : -1) + zalozky.length) % zalozky.length;
    setVybrana(dalsi);
    tlacitka.current[dalsi]?.focus();
  };

  return (
    <>
      <div className={styles.zalozky} role="tablist" aria-label={popisek}>
        {zalozky.map((z, i) => (
          <button
            key={z.id}
            ref={(prvek) => {
              tlacitka.current[i] = prvek;
            }}
            type="button"
            role="tab"
            id={`zalozka-${z.id}`}
            aria-controls={`panel-${z.id}`}
            aria-selected={vybrana === i}
            tabIndex={vybrana === i ? 0 : -1}
            onClick={() => setVybrana(i)}
            onKeyDown={(e) => klavesa(e, i)}
          >
            {z.nazev}
          </button>
        ))}
      </div>
      {zalozky.map((z, i) => (
        <div key={z.id} role="tabpanel" id={`panel-${z.id}`} aria-labelledby={`zalozka-${z.id}`} hidden={vybrana !== i}>
          {z.obsah}
        </div>
      ))}
    </>
  );
}
