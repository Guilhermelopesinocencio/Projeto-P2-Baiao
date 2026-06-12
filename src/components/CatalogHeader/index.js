import styles from "./CatalogHeader.module.css";

export default function CatalogHeader({ titulo, subtitulo }) {
  return (
    <header className={styles.header}>
      <h1 className={styles.titulo}>{titulo}</h1>
      {subtitulo && <p className={styles.subtitulo}>{subtitulo}</p>}
    </header>
  );
}
