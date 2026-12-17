import Link from "next/link";
import StrankaSMenu from "@/components/StrankaSMenu";

export default function StrankaNenalezena() {
  return (
    <StrankaSMenu titulek="Stránka nenalezena" drobecky={[{ nazev: "Stránka nenalezena" }]}>
      <p style={{ margin: 0 }}>Hledaná stránka neexistuje nebo byla přesunuta.</p>
      <p style={{ margin: 0 }}>
        <Link className="tlacitko" href="/">
          Zpět na úvodní stránku
        </Link>
      </p>
    </StrankaSMenu>
  );
}
