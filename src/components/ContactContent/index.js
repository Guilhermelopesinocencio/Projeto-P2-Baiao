import styles from "@/components/ContactContent/ContactContent.module.css";
import { CiLocationOn, CiMail } from "react-icons/ci";
import { FaWhatsapp } from "react-icons/fa";

const ContactContent = () => {
  return (
    <div className={`${styles.column} ${styles.left}`}>
      <p>
        Fale com a equipe da Tênis Nation. Estamos prontos para ajudar com
        dúvidas sobre produtos, pedidos e entregas.
      </p>
      <div className={styles.icons}>
        <div className={styles.row}>
          <i>
            <CiMail />
          </i>
          <div className={styles.info}>
            <div className={styles.head}>E-mail</div>
            <div className={styles.subTitle}>contato@tenisnation.com.br</div>
          </div>
        </div>
        <div className={styles.row}>
          <i>
            <FaWhatsapp />
          </i>
          <div className={styles.info}>
            <div className={styles.head}>WhatsApp</div>
            <div className={styles.subTitle}>(62) 99999-0000</div>
          </div>
        </div>
        <div className={styles.row}>
          <i>
            <CiLocationOn />
          </i>
          <div className={styles.info}>
            <div className={styles.head}>Endereço</div>
            <div className={styles.subTitle}>Goiânia - GO</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactContent;
