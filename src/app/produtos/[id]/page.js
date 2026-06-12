import Footer from "@/components/Footer";
import Menu from "@/components/Menu";
import ProdutoDetalhe from "@/components/ProdutoDetalhe";
import { getProdutoById } from "@/data/produtos";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const produto = getProdutoById(id);

  if (!produto) {
    return { title: "Produto não encontrado" };
  }

  return {
    title: produto.nome,
    description: produto.descricao,
  };
}

export default async function ProdutoPage({ params }) {
  const { id } = await params;
  const produto = getProdutoById(id);

  if (!produto) {
    notFound();
  }

  return (
    <main>
      <Menu />
      <ProdutoDetalhe produto={produto} />
      <Footer />
    </main>
  );
}
