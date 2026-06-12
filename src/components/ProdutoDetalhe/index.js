"use client";

import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import LikeButton from "@/components/LikeButton";
import { formatarPreco } from "@/data/produtos";
import { useCarrinho } from "@/context/CarrinhoContext";
import styles from "./ProdutoDetalhe.module.css";

export default function ProdutoDetalhe({ produto }) {
  const { getQuantidade } = useCarrinho();
  const qtd = getQuantidade(produto.id);

  return (
    <section className={styles.section}>
      <div className={styles.maxWidth}>
        <Link href="/produtos" className={styles.voltar}>
          ← Voltar para a loja
        </Link>
        <div className={styles.layout}>
          <div className={styles.imageBox}>
            <Image
              src={produto.imagem}
              alt={produto.nome}
              width={600}
              height={450}
              className={styles.image}
              priority
            />
          </div>
          <div className={styles.info}>
            <div className={styles.topRow}>
              <span className={styles.marca}>{produto.marca}</span>
              <LikeButton produtoId={produto.id} />
            </div>
            <h1 className={styles.nome}>{produto.nome}</h1>
            <p className={styles.preco}>{formatarPreco(produto.preco)}</p>
            <p className={styles.descricao}>{produto.descricao}</p>
            {qtd > 0 && (
              <p className={styles.noCarrinho}>
                {qtd} unidade{qtd > 1 ? "s" : ""} no carrinho
              </p>
            )}
            <AddToCartButton produtoId={produto.id} />
            <Link href="/carrinho" className={styles.verCarrinho}>
              Ver carrinho
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
