import Link from "next/link";
import { notFound } from "next/navigation";
import Placeholder from "@/components/Placeholder";
import { GRY } from "@/data/las";
import styles from "./gra.module.css";

export function generateStaticParams() {
  return Object.keys(GRY).map((id) => ({ id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  return Object.hasOwn(GRY, id) ? { title: GRY[id].tytul } : {};
}

// Tymczasowa strona gry. Gotowe minigry zastąpią ramkę poniżej.
export default async function StronaGry({ params }) {
  const { id } = await params;
  if (!Object.hasOwn(GRY, id)) notFound();
  const gra = GRY[id];

  return (
    <main className={styles.gra}>
      <h1>{gra.tytul}</h1>
      <p>{gra.opis}</p>
      <Placeholder
        podpis="Minigra w przygotowaniu"
        className={styles.pole}
      />
      <Link href="/las" className="przycisk">
        ← Wracam do lasu
      </Link>
    </main>
  );
}
