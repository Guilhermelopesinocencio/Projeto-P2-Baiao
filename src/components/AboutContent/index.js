import styles from "./AboutContent.module.css";

const AboutContent = () => {
  return (
    <section className={styles.about}>
      <div className={styles.maxWidth}>
        <h1 className={styles.title}>Sobre a Tênis Nation</h1>
        <div className={styles.box}>
          <p>
            A <strong>Tênis Nation</strong> é uma loja online especializada em
            tênis das marcas Adidas e Nike. Nosso objetivo é oferecer uma
            experiência de compra simples, rápida e segura.
          </p>
          <p>
            Navegue pela loja, adicione os produtos ao carrinho e finalize seu
            pedido em poucos cliques. Trabalhamos com modelos casuais,
            esportivos e urbanos para todos os estilos.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutContent;
