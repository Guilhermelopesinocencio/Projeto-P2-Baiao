"use client";

import styles from "@/components/Menu/Menu.module.css";
import Link from "next/link";
import { useState } from "react";
import { FaBars, FaShoppingCart } from "react-icons/fa";
import { useCarrinho } from "@/context/CarrinhoContext";

const Menu = () => {
  const [isActive, setIsActive] = useState(false);
  const { totalItens } = useCarrinho();

  const activeMenu = () => setIsActive(!isActive);

  return (
    <nav className={styles.navbar}>
      <div className={styles.maxWidth}>
        <div className={styles.logo}>
          <Link href="/">
            Tênis <span>Nation</span>
          </Link>
        </div>
        <ul
          className={`${styles.menu} ${isActive ? styles.active : ""}`}
          id={styles.menuSite}
        >
          <li>
            <Link href="/" onClick={() => setIsActive(false)}>
              Início
            </Link>
          </li>
          <li>
            <Link href="/produtos" onClick={() => setIsActive(false)}>
              Loja
            </Link>
          </li>
          <li>
            <Link href="/favoritos" onClick={() => setIsActive(false)}>
              Favoritos
            </Link>
          </li>
          <li>
            <Link href="/about" onClick={() => setIsActive(false)}>
              Sobre
            </Link>
          </li>
          <li>
            <Link href="/contact" onClick={() => setIsActive(false)}>
              Contato
            </Link>
          </li>
        </ul>
        <div className={styles.actions}>
          <Link href="/carrinho" className={styles.carrinho}>
            <FaShoppingCart />
            {totalItens > 0 && (
              <span className={styles.badge}>{totalItens}</span>
            )}
          </Link>
          <div className={styles.menuBtn} onClick={activeMenu}>
            <FaBars id={styles.menuIcon} />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Menu;
