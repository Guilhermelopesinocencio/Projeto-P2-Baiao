import Footer from "@/components/Footer";
import Menu from "@/components/Menu";
import Link from "next/link";
import styles from "@/styles/NotFound.module.css";

export default function ProdutoNotFound() {
  return (
    <main>
      <Menu />
      <div className={styles.notFound}>
        <h1>Produto não encontrado</h1>
        <Link href="/produtos">Voltar ao catálogo</Link>
      </div>
      <Footer />
    </main>
  );
}
