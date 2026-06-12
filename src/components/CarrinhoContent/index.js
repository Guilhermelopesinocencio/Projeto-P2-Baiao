"use client";

import Image from "next/image";
import Link from "next/link";
import { FaMinus, FaPlus, FaTrash } from "react-icons/fa";
import { useCarrinho } from "@/context/CarrinhoContext";
import { formatarPreco } from "@/data/produtos";
import styles from "./CarrinhoContent.module.css";

export default function CarrinhoContent() {
  const {
    itensComDetalhes,
    totalPreco,
    updateQuantidade,
    removeFromCart,
    clearCart,
  } = useCarrinho();

  if (itensComDetalhes.length === 0) {
    return (
      <section className={styles.section}>
        <div className={styles.container}>
          <h1 className={styles.titulo}>Carrinho</h1>
          <div className={styles.vazio}>
            <p>Seu carrinho está vazio.</p>
            <Link href="/produtos" className={styles.btnPrimario}>
              Ir para a loja
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.titulo}>Carrinho</h1>
          <button type="button" className={styles.limpar} onClick={clearCart}>
            Limpar carrinho
          </button>
        </div>

        <ul className={styles.lista}>
          {itensComDetalhes.map((item) => (
            <li key={item.id} className={styles.item}>
              <Link href={`/produtos/${item.id}`} className={styles.imagemLink}>
                <Image
                  src={item.imagem}
                  alt={item.nome}
                  width={100}
                  height={80}
                  className={styles.imagem}
                />
              </Link>
              <div className={styles.detalhes}>
                <Link href={`/produtos/${item.id}`} className={styles.nome}>
                  {item.nome}
                </Link>
                <span className={styles.marca}>{item.marca}</span>
                <p className={styles.unitario}>
                  {formatarPreco(item.preco)} cada
                </p>
              </div>
              <div className={styles.qtd}>
                <button
                  type="button"
                  onClick={() =>
                    updateQuantidade(item.id, item.quantidade - 1)
                  }
                  aria-label="Diminuir quantidade"
                >
                  <FaMinus />
                </button>
                <span>{item.quantidade}</span>
                <button
                  type="button"
                  onClick={() =>
                    updateQuantidade(item.id, item.quantidade + 1)
                  }
                  aria-label="Aumentar quantidade"
                >
                  <FaPlus />
                </button>
              </div>
              <p className={styles.subtotal}>
                {formatarPreco(item.preco * item.quantidade)}
              </p>
              <button
                type="button"
                className={styles.remover}
                onClick={() => removeFromCart(item.id)}
                aria-label="Remover item"
              >
                <FaTrash />
              </button>
            </li>
          ))}
        </ul>

        <div className={styles.resumo}>
          <div className={styles.totalRow}>
            <span>Total</span>
            <strong>{formatarPreco(totalPreco)}</strong>
          </div>
          <Link href="/produtos" className={styles.btnSecundario}>
            Continuar comprando
          </Link>
          <button type="button" className={styles.btnPrimario}>
            Finalizar compra
          </button>
        </div>
      </div>
    </section>
  );
}
