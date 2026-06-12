"use client";

import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useFavoritos } from "@/context/FavoritosContext";
import styles from "./LikeButton.module.css";

export default function LikeButton({ produtoId }) {
  const { isFavorito, toggleFavorito } = useFavoritos();
  const ativo = isFavorito(produtoId);

  return (
    <button
      type="button"
      className={`${styles.btn} ${ativo ? styles.ativo : ""}`}
      onClick={() => toggleFavorito(produtoId)}
      aria-label={ativo ? "Remover dos favoritos" : "Adicionar aos favoritos"}
      aria-pressed={ativo}
    >
      {ativo ? <FaHeart /> : <FaRegHeart />}
    </button>
  );
}
