import { FaTruck, FaShieldAlt, FaCreditCard } from "react-icons/fa";
import styles from "./HomeServ.module.css";

const HomeServ = () => {
  return (
    <section className={styles.section}>
      <div className={styles.maxWidth}>
        <div className={styles.grid}>
          <div className={styles.item}>
            <FaTruck />
            <h3>Entrega rápida</h3>
            <p>Enviamos para todo o Brasil.</p>
          </div>
          <div className={styles.item}>
            <FaShieldAlt />
            <h3>Produtos originais</h3>
            <p>Marcas Adidas e Nike.</p>
          </div>
          <div className={styles.item}>
            <FaCreditCard />
            <h3>Pagamento seguro</h3>
            <p>Cartão, Pix e boleto.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HomeServ;
