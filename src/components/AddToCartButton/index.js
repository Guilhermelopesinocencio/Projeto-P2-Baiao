"use client";

import { useState } from "react";
import { useCarrinho } from "@/context/CarrinhoContext";
import styles from "./AddToCartButton.module.css";

export default function AddToCartButton({ produtoId, compacto = false }) {
  const { addToCart, getQuantidade } = useCarrinho();
  const [msg, setMsg] = useState(false);
  const qtd = getQuantidade(produtoId);

  const handleClick = () => {
    addToCart(produtoId);
    setMsg(true);
    setTimeout(() => setMsg(false), 1500);
  };

  return (
    <button
      type="button"
      className={`${styles.btn} ${compacto ? styles.compacto : ""}`}
      onClick={handleClick}
    >
      {msg ? "Adicionado!" : qtd > 0 ? `Comprar (${qtd} no carrinho)` : "Comprar"}
    </button>
  );
}
