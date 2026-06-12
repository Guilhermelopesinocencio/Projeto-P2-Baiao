import Providers from "./providers";
import "@/styles/globals.css";

export const metadata = {
  title: {
    default: "Tênis Nation - Loja de Tênis",
    template: "%s | Tênis Nation",
  },
  description: "Compre tênis Adidas e Nike na Tênis Nation",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
