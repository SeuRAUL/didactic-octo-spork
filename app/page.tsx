import styles from "./page.module.css";

const nomes = ["SEURAUL", "IASMIN", "ADA"];

export default function Home() {
  return (
    <main>
      <ul className={styles.list}>
        {nomes.map((nome) => (
          <li key={nome} className={styles.item}>
            {nome}
          </li>
        ))}
      </ul>
    </main>
  );
}
