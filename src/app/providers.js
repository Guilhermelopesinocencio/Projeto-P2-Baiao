"use client";

import { CarrinhoProvider } from "@/context/CarrinhoContext";
import { FavoritosProvider } from "@/context/FavoritosContext";

export default function Providers({ children }) {
  return (
    <FavoritosProvider>
      <CarrinhoProvider>{children}</CarrinhoProvider>
    </FavoritosProvider>
  );
}
