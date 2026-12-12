import Link from "next/link";
import Placeholder from "@/components/Placeholder";
import { GRAFIKI, GRY, NAZWA_GRY } from "@/data/las";
import styles from "./menu.module.css";

export default function Menu() {
  return (
    <main className={styles.menu}>
      {GRAFIKI.menu && (
        <Placeholder grafika={GRAFIKI.menu} podpis="" className={styles.logo} />
      )}
      <h1>{NAZWA_GRY}</h1>
      <p>
        Las trochę zwariował! Ktoś nabałaganił, liście pomyliły drzewa, a kret
        zgubił drogę do domu. Pomożesz?
      </p>
      <Link href="/las" className={`przycisk ${styles.start}`}>
        Wchodzę do lasu
      </Link>

      <h2>Zadania w lesie</h2>
      <ul className={styles.gry}>
        {Object.entries(GRY).map(([id, gra]) => (
          <li key={id}>
            <Link href={`/gry/${id}`}>
              <strong>{gra.tytul}</strong>
              <span>Wkrótce</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
