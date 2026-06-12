"use client";

import Link from "next/link";
import CatalogHeader from "@/components/CatalogHeader";
import ProductGrid from "@/components/ProductGrid";
import { produtos } from "@/data/produtos";
import { useFavoritos } from "@/context/FavoritosContext";
import styles from "./FavoritosContent.module.css";

export default function FavoritosContent() {
  const { favoritos } = useFavoritos();
  const lista = produtos.filter((p) => favoritos.includes(p.id));

  return (
    <section className={styles.section}>
      <div className={styles.maxWidth}>
        <CatalogHeader
          titulo="Meus Favoritos"
          subtitulo="Produtos que você curtiu no catálogo."
        />
        {lista.length === 0 ? (
          <div className={styles.vazio}>
            <p>Você ainda não favoritou nenhum tênis.</p>
            <Link href="/produtos">Ir para a loja</Link>
          </div>
        ) : (
          <ProductGrid produtos={lista} />
        )}
      </div>
    </section>
  );
}
