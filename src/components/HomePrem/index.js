import Link from "next/link";
import ProductGrid from "@/components/ProductGrid";
import { produtos } from "@/data/produtos";
import styles from "./HomePrem.module.css";

const HomePrem = () => {
  const destaques = produtos.slice(0, 4);

  return (
    <section className={styles.section}>
      <div className={styles.maxWidth}>
        <div className={styles.header}>
          <h2>Destaques</h2>
          <Link href="/produtos">Ver todos →</Link>
        </div>
        <ProductGrid produtos={destaques} />
      </div>
    </section>
  );
};

export default HomePrem;
