export const produtos = [
  {
    id: 1,
    nome: "Adidas Grand Court",
    marca: "Adidas",
    preco: 349.9,
    imagem: "/images/produtos/produto-1.png",
    descricao:
      "Tênis casual em couro sintético branco com listras pretas clássicas. Ideal para o dia a dia com conforto e estilo atemporal.",
  },
  {
    id: 2,
    nome: "Adidas Baseline",
    marca: "Adidas",
    preco: 299.9,
    imagem: "/images/produtos/produto-2.png",
    descricao:
      "Modelo totalmente branco com detalhes perfurados nas laterais. Leve, versátil e combina com qualquer look.",
  },
  {
    id: 3,
    nome: "Nike Running Pro",
    marca: "Nike",
    preco: 449.9,
    imagem: "/images/produtos/produto-3.png",
    descricao:
      "Tênis de corrida com cabedal em mesh respirável, solado em espuma e detalhes em verde neon para alta visibilidade.",
  },
  {
    id: 4,
    nome: "Nike Court Vision Low",
    marca: "Nike",
    preco: 399.9,
    imagem: "/images/produtos/produto-4.png",
    descricao:
      "Silhueta inspirada no basquete com combinação preto e branco. Swoosh em destaque e solado de borracha resistente.",
  },
  {
    id: 5,
    nome: "Nike Air Max",
    marca: "Nike",
    preco: 599.9,
    imagem: "/images/produtos/produto-5.png",
    descricao:
      "Amortecimento Air visível no calcanhar, mesh no cabedal e design esportivo para máximo conforto em longas caminhadas.",
  },
  {
    id: 6,
    nome: "Nike Court Vision Bred",
    marca: "Nike",
    preco: 429.9,
    imagem: "/images/produtos/produto-6.png",
    descricao:
      "Edição nas cores preto e vermelho com solado branco. Visual marcante para quem busca personalidade no estilo urbano.",
  },
  {
    id: 7,
    nome: "Nike Air Max SC",
    marca: "Nike",
    preco: 549.9,
    imagem: "/images/produtos/produto-7.png",
    descricao:
      "Versão simplificada da linha Air Max com unidade de ar no calcanhar, cabedal em mesh e overlays em sintético.",
  },
  {
    id: 8,
    nome: "Nike Downshifter",
    marca: "Nike",
    preco: 379.9,
    imagem: "/images/produtos/produto-8.png",
    descricao:
      "Tênis de entrada para corrida com solado em espuma macia, cabedal respirável e detalhes em verde neon.",
  },
];

export function getProdutoById(id) {
  return produtos.find((p) => p.id === Number(id));
}

export function formatarPreco(valor) {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
