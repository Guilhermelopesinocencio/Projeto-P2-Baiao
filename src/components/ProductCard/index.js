"use client";

import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/AddToCartButton";
import LikeButton from "@/components/LikeButton";
import { formatarPreco } from "@/data/produtos";
import styles from "./ProductCard.module.css";

export default function ProductCard({ produto }) {
  return (
    <article className={styles.card}>
      <Link href={`/produtos/${produto.id}`} className={styles.imageWrap}>
        <Image
          src={produto.imagem}
          alt={produto.nome}
          width={400}
          height={300}
          className={styles.image}
        />
        <div className={styles.like} onClick={(e) => e.preventDefault()}>
          <LikeButton produtoId={produto.id} />
        </div>
      </Link>
      <div className={styles.body}>
        <span className={styles.marca}>{produto.marca}</span>
        <Link href={`/produtos/${produto.id}`}>
          <h3 className={styles.nome}>{produto.nome}</h3>
        </Link>
        <p className={styles.preco}>{formatarPreco(produto.preco)}</p>
        <AddToCartButton produtoId={produto.id} />
      </div>
    </article>
  );
}
