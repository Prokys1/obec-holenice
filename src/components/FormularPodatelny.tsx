"use client";

import { useState, type FormEvent } from "react";
import styles from "./FormularPodatelny.module.css";

const poleOdesilatele = [
  { id: "jmeno", popisek: "Jméno a příjmení", napoveda: "Jan Novák", typ: "text", automaticky: "name", siroke: true },
  { id: "ulice", popisek: "Ulice a číslo popisné", napoveda: "Holenice 12", typ: "text", automaticky: "street-address" },
  { id: "obec", popisek: "Obec", napoveda: "Holenice", typ: "text", automaticky: "address-level2" },
  { id: "psc", popisek: "PSČ", napoveda: "506 01", typ: "text", automaticky: "postal-code" },
  { id: "telefon", popisek: "Kontaktní telefon", napoveda: "+420", typ: "tel", automaticky: "tel" },
  { id: "email", popisek: "Kontaktní e-mail", napoveda: "vas@email.cz", typ: "email", automaticky: "email" },
];

export default function FormularPodatelny() {
  const [stav, setStav] = useState("");
  const [chyba, setChyba] = useState(false);

  const zkontrolovat = (formular: HTMLFormElement): string => {
    const prazdne = [...formular.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("[required]")].find((p) => !p.value.trim());
    if (prazdne) {
      prazdne.focus();
      const popisek = formular.querySelector(`label[for="${prazdne.id}"]`)?.textContent ?? "Pole";
      return `Vyplňte prosím pole „${popisek}“.`;
    }
    const kontrola = formular.querySelector<HTMLInputElement>("#kontrola");
    if (kontrola && kontrola.value.trim() !== "2") {
      kontrola.focus();
      return "Odpověď na kontrolní otázku není správná.";
    }
    return "";
  };

  const odeslat = (udalost: FormEvent<HTMLFormElement>) => {
    udalost.preventDefault();
    const vysledek = zkontrolovat(udalost.currentTarget);
    setChyba(vysledek !== "");
    setStav(vysledek || "Formulář je v pořádku. Odesílání bude funkční po propojení se serverem.");
  };

  return (
    <form className={`${styles.formular} karta`} noValidate onSubmit={odeslat}>
      {poleOdesilatele.map((p) => (
        <div key={p.id} className={`${styles.poleFormulare} ${p.siroke ? styles.siroke : ""}`}>
          <label htmlFor={p.id}>{p.popisek}</label>
          <input className="pole" id={p.id} name={p.id} type={p.typ} placeholder={p.napoveda} autoComplete={p.automaticky} required={p.id === "jmeno"} />
        </div>
      ))}
      <div className={`${styles.poleFormulare} ${styles.siroke}`}>
        <label htmlFor="predmet">Předmět</label>
        <input className="pole" id="predmet" name="predmet" type="text" placeholder="Čeho se zpráva týká" required />
      </div>
      <div className={`${styles.poleFormulare} ${styles.siroke}`}>
        <label htmlFor="obsah-zpravy">Obsah dopisu či žádosti</label>
        <textarea className="pole" id="obsah-zpravy" name="obsah-zpravy" rows={6} placeholder="Text zprávy nebo žádosti" required />
      </div>
      <div className={styles.poleFormulare}>
        <label htmlFor="kontrola">Kontrolní otázka: kolik je 1 + 1?</label>
        <input className="pole" id="kontrola" name="kontrola" type="text" inputMode="numeric" placeholder="Odpověď" required />
      </div>
      <div className={`${styles.odeslat} ${styles.siroke}`}>
        <button className="tlacitko" type="submit">
          Odeslat zprávu
        </button>
        <p className={`${styles.stav} ${chyba ? styles.chyba : ""}`} role="status">
          {stav}
        </p>
      </div>
    </form>
  );
}
