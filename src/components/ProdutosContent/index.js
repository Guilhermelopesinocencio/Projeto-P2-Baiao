"use client";

import { useMemo, useState } from "react";
import CatalogHeader from "@/components/CatalogHeader";
import ProductGrid from "@/components/ProductGrid";
import SearchBar from "@/components/SearchBar";
import { produtos } from "@/data/produtos";
import { useCarrinho } from "@/context/CarrinhoContext";
import { useFavoritos } from "@/context/FavoritosContext";
import styles from "./ProdutosContent.module.css";

export default function ProdutosContent() {
  const [busca, setBusca] = useState("");
  const { favoritos } = useFavoritos();
  const { totalItens } = useCarrinho();

  const filtrados = useMemo(() => {
    const termo = busca.toLowerCase().trim();
    if (!termo) return produtos;
    return produtos.filter(
      (p) =>
        p.nome.toLowerCase().includes(termo) ||
        p.marca.toLowerCase().includes(termo)
    );
  }, [busca]);

  return (
    <section className={styles.section}>
      <div className={styles.maxWidth}>
        <CatalogHeader
          titulo="Loja"
          subtitulo="Escolha seu tênis e adicione ao carrinho."
        />
        <div className={styles.toolbar}>
          <SearchBar value={busca} onChange={setBusca} />
          <span className={styles.contador}>
            {filtrados.length} produto{filtrados.length !== 1 ? "s" : ""} ·{" "}
            {totalItens} no carrinho · {favoritos.length} favorito
            {favoritos.length !== 1 ? "s" : ""}
          </span>
        </div>
        <ProductGrid produtos={filtrados} />
      </div>
    </section>
  );
}
