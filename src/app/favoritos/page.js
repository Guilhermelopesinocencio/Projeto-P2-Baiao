import FavoritosContent from "@/components/FavoritosContent";
import Footer from "@/components/Footer";
import Menu from "@/components/Menu";

export const metadata = {
  title: "Favoritos",
  description: "Seus tênis favoritos",
};

export default function Favoritos() {
  return (
    <main>
      <Menu />
      <FavoritosContent />
      <Footer />
    </main>
  );
}
