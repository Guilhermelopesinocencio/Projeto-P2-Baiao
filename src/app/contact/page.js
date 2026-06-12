import ContactContent from "@/components/ContactContent";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import Menu from "@/components/Menu";
import styles from "@/styles/Contact.module.css";

export const metadata = {
  title: "Contato",
  description: "Entre em contato com a Tênis Nation",
};

export default function Contact() {
  return (
    <main>
      <Menu />
      <section className={`${styles.content} ${styles.contact}`}>
        <div className={styles.maxWidth}>
          <h2 className={styles.title}>Contato</h2>
          <div className={styles.contactContent}>
            <ContactContent />
            <ContactForm />
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
