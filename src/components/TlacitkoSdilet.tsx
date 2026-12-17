"use client";

import { useState } from "react";
import { Share2 } from "lucide-react";

export default function TlacitkoSdilet() {
  const [zkopirovano, setZkopirovano] = useState(false);

  const sdilet = async () => {
    const adresa = window.location.href;
    if (navigator.share) {
      await navigator.share({ title: document.title, url: adresa }).catch(() => {});
      return;
    }
    await navigator.clipboard?.writeText(adresa);
    setZkopirovano(true);
  };

  return (
    <button className="tlacitko tlacitko--obrys" type="button" onClick={sdilet}>
      {zkopirovano ? "Odkaz zkopírován" : "Sdílet"}
      <Share2 size={18} strokeWidth={1.5} aria-hidden="true" />
    </button>
  );
}
