"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { produtos } from "@/data/produtos";

const CarrinhoContext = createContext(null);
const STORAGE_KEY = "tenis-nation-carrinho";

export function CarrinhoProvider({ children }) {
  const [itens, setItens] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setItens(JSON.parse(saved));
    } catch {
      setItens([]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(itens));
  }, [itens]);

  const addToCart = (id) => {
    setItens((prev) => {
      const existe = prev.find((i) => i.id === id);
      if (existe) {
        return prev.map((i) =>
          i.id === id ? { ...i, quantidade: i.quantidade + 1 } : i
        );
      }
      return [...prev, { id, quantidade: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setItens((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantidade = (id, quantidade) => {
    if (quantidade < 1) {
      removeFromCart(id);
      return;
    }
    setItens((prev) =>
      prev.map((i) => (i.id === id ? { ...i, quantidade } : i))
    );
  };

  const clearCart = () => setItens([]);

  const totalItens = itens.reduce((acc, i) => acc + i.quantidade, 0);

  const itensComDetalhes = itens
    .map((item) => {
      const produto = produtos.find((p) => p.id === item.id);
      if (!produto) return null;
      return { ...produto, quantidade: item.quantidade };
    })
    .filter(Boolean);

  const totalPreco = itensComDetalhes.reduce(
    (acc, i) => acc + i.preco * i.quantidade,
    0
  );

  const getQuantidade = (id) =>
    itens.find((i) => i.id === id)?.quantidade || 0;

  return (
    <CarrinhoContext.Provider
      value={{
        itens,
        itensComDetalhes,
        totalItens,
        totalPreco,
        addToCart,
        removeFromCart,
        updateQuantidade,
        clearCart,
        getQuantidade,
      }}
    >
      {children}
    </CarrinhoContext.Provider>
  );
}

export function useCarrinho() {
  const ctx = useContext(CarrinhoContext);
  if (!ctx) throw new Error("useCarrinho deve ser usado dentro de CarrinhoProvider");
  return ctx;
}
