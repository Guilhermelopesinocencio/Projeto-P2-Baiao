import Link from "next/link";
import styles from "./HomeTop.module.css";

const HomeTop = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <p className={styles.tag}>Loja online de tênis</p>
        <h1>
          Tênis <span>Nation</span>
        </h1>
        <p className={styles.sub}>
          Adidas e Nike com os melhores preços. Compre com poucos cliques.
        </p>
        <Link href="/produtos" className={styles.btn}>
          Comprar agora
        </Link>
      </div>
    </section>
  );
};

export default HomeTop;
