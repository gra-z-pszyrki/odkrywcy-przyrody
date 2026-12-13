"use client";

import Link from "next/link";
import { useState } from "react";
import { GRAFIKI, OBIEKTY } from "@/data/las";
import Ksiazka from "./Ksiazka";
import Placeholder from "./Placeholder";
import styles from "./PlanszaLasu.module.css";

export default function PlanszaLasu() {
  const [pora, setPora] = useState("dzien");
  const [wybrany, setWybrany] = useState(null);
  const [podniesione, setPodniesione] = useState([]);
  const noc = pora === "noc";
  const tlo = GRAFIKI.tlaLasu[pora];

  function kliknij(obiekt) {
    // Pierwsze kliknięcie podnosi kamień, drugie otwiera książkę.
    if (obiekt.podSpodem && !podniesione.includes(obiekt.id)) {
      setPodniesione([...podniesione, obiekt.id]);
      return;
    }
    setWybrany(obiekt);
  }

  return (
    <main className={`${styles.strona} ${noc ? styles.noc : ""}`}>
      <header className={styles.pasek}>
        <Link href="/" className="przycisk drugi">
          ← Menu
        </Link>
        <h1>Kliknij coś w lesie!</h1>
        <button className="przycisk" onClick={() => setPora(noc ? "dzien" : "noc")}>
          {noc ? "☀️ Włącz dzień" : "🌙 Włącz noc"}
        </button>
      </header>

      <div className={styles.przewijanie}>
        <div
          className={styles.plansza}
          style={tlo ? { backgroundImage: "url(" + JSON.stringify(tlo) + ")" } : undefined}
        >
          {OBIEKTY.filter((o) => !o.pora || o.pora === pora).map((o) => {
            const podniesiony = podniesione.includes(o.id);
            const nazwa = podniesiony ? `${o.podSpodem} Poznaj ciekawostki` : o.nazwa;
            return (
              <button
                key={o.id}
                className={`${styles.obiekt} ${podniesiony ? styles.podniesiony : ""}`}
                style={{
                  left: `${o.x}%`,
                  top: `${o.y}%`,
                  width: `${o.szer}%`,
                  height: `${o.wys}%`,
                }}
                onClick={() => kliknij(o)}
                aria-label={nazwa}
                title={nazwa}
              >
                {podniesiony && (
                  <Placeholder
                    grafika={o.grafikaPodSpodem}
                    podpis={o.podSpodem}
                    className={styles.znalezisko}
                  />
                )}
                <Placeholder grafika={o.grafika} podpis={o.nazwa} className={styles.wyglad} />
              </button>
            );
          })}
        </div>
      </div>

      {wybrany && <Ksiazka obiekt={wybrany} onZamknij={() => setWybrany(null)} />}
    </main>
  );
}
