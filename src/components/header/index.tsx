// src/components/header/index.tsx

"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "antd";

import { MenuMobile } from "./menu-mobile";
import { Submenu } from "./submenu";

import styles from "./header.module.scss";

export function Header() {
  const [submenuOpened, setSubmenuOpened] = useState<string>();

  return (
    <header
      className={`${styles.container}`}
      onMouseLeave={() => setSubmenuOpened(undefined)}
    >
        <nav className={`container ${styles.nav}`}>
          <Link href="/" className={styles.logo}>
            <Image
              src="/logo.svg"
              width={140}
              height={50}
              alt="Logo Rovema Bank"
            />
          </Link>

          <div className={styles.menu}>
            <Link className={styles.menuItem} href="/#winner">
              Consórcio Rovema Bank
            </Link>
            <Link className={styles.menuItem} href="/#itworks">
              Vantagens
            </Link>
            <Link className={styles.menuItem} href="/#benefits">
              Como Funciona
            </Link>
            <Link className={styles.menuItem} href="/#plans">
              Planos & Parcelas
            </Link>
            <Link className={styles.menuItem} href="/#faq">
              Dúvidas
            </Link>
            <div className={styles.clientArea}>
              <Button
                size="middle"
                block
                type="default"
                style={{ borderRadius: 999}}
                className={styles.buttonClientArea}
              >
                <Link href="/area-do-cliente">
                  <span className={styles.actionClientArea}>
                    Área do Cliente
                  </span>
                </Link>
              </Button>
            </div>
            <div className={styles.actions}>
              <Button
                size="middle"
                block
                type="default"
                style={{ borderRadius: 999}}
                className={styles.button}
              >
                <Link href="/#simulator">
                  <span className={styles.action}>Simular Agora!</span>
                </Link>
              </Button>
            </div>
          </div>

          <MenuMobile />
        </nav>

    </header>
  );
}
