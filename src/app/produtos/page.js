import Footer from "@/components/Footer";
import Menu from "@/components/Menu";
import ProdutosContent from "@/components/ProdutosContent";

export const metadata = {
  title: "Loja",
  description: "Tênis Adidas e Nike - Tênis Nation",
};

export default function Produtos() {
  return (
    <main>
      <Menu />
      <ProdutosContent />
      <Footer />
    </main>
  );
}
