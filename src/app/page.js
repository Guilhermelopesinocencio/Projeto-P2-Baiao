import Footer from "@/components/Footer";
import HomePrem from "@/components/HomePrem";
import HomeServ from "@/components/HomeServ";
import HomeTop from "@/components/HomeTop";
import Menu from "@/components/Menu";

export const metadata = {
  title: "Tênis Nation - Loja de Tênis",
  description: "Compre tênis Adidas e Nike na Tênis Nation",
};

export default function Home() {
  return (
    <main>
      <Menu />
      <HomeTop />
      <HomeServ />
      <HomePrem />
      <Footer />
    </main>
  );
}
