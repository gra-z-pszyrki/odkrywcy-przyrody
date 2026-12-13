"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { GRY } from "@/data/las";
import Placeholder from "./Placeholder";
import styles from "./Ksiazka.module.css";

// Książka z ciekawostkami: jedna ciekawostka na stronę, na końcu przycisk do gry.
export default function Ksiazka({ obiekt, onZamknij }) {
  const dialogRef = useRef(null);
  const [strona, setStrona] = useState(0);
  const ostatnia = strona === obiekt.ciekawostki.length - 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={styles.ksiazka}
      onClose={onZamknij}
      aria-labelledby="tytul-ksiazki"
    >
      <button
        className={styles.zamknij}
        onClick={() => dialogRef.current.close()}
        aria-label="Zamknij książkę"
      >
        ✕
      </button>
      <h2 id="tytul-ksiazki">{obiekt.nazwa}</h2>
      <Placeholder
        grafika={obiekt.grafikaPodSpodem ?? obiekt.grafika}
        podpis={obiekt.podSpodem ?? obiekt.nazwa}
        className={styles.obrazek}
      />
      <p className={styles.tekst} aria-live="polite">
        {obiekt.ciekawostki[strona]}
      </p>

      <div className={styles.nawigacja}>
        <button
          className="przycisk drugi"
          onClick={() => setStrona(strona - 1)}
          disabled={strona === 0}
        >
          ← Wstecz
        </button>
        <span>
          {strona + 1} / {obiekt.ciekawostki.length}
        </span>
        {!ostatnia ? (
          <button className="przycisk" onClick={() => setStrona(strona + 1)}>
            Dalej →
          </button>
        ) : obiekt.gra ? (
          <Link className="przycisk" href={`/gry/${obiekt.gra}`} onClick={onZamknij}>
            Zobacz zadanie: {GRY[obiekt.gra].tytul}
          </Link>
        ) : (
          <button className="przycisk" onClick={() => dialogRef.current.close()}>
            Wracam do lasu
          </button>
        )}
      </div>
    </dialog>
  );
}
