import CarrinhoContent from "@/components/CarrinhoContent";
import Footer from "@/components/Footer";
import Menu from "@/components/Menu";

export const metadata = {
  title: "Carrinho",
  description: "Seu carrinho de compras",
};

export default function Carrinho() {
  return (
    <main>
      <Menu />
      <CarrinhoContent />
      <Footer />
    </main>
  );
}
