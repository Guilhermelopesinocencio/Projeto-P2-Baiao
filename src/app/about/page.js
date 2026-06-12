import AboutContent from "@/components/AboutContent";
import Footer from "@/components/Footer";
import Menu from "@/components/Menu";

export const metadata = {
  title: "Sobre",
};

export default function About() {
  return (
    <main>
      <Menu />
      <AboutContent />
      <Footer />
    </main>
  );
}
