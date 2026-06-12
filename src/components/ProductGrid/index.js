import ProductCard from "@/components/ProductCard";
import styles from "./ProductGrid.module.css";

export default function ProductGrid({ produtos }) {
  if (produtos.length === 0) {
    return <p className={styles.vazio}>Nenhum produto encontrado.</p>;
  }

  return (
    <div className={styles.grid}>
      {produtos.map((produto) => (
        <ProductCard key={produto.id} produto={produto} />
      ))}
    </div>
  );
}
