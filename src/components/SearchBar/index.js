"use client";

import { FaSearch } from "react-icons/fa";
import styles from "./SearchBar.module.css";

export default function SearchBar({ value, onChange }) {
  return (
    <div className={styles.wrapper}>
      <FaSearch className={styles.icon} aria-hidden />
      <input
        type="search"
        className={styles.input}
        placeholder="Buscar tênis por nome ou marca..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Buscar produtos"
      />
    </div>
  );
}
