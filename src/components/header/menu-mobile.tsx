'use client';
import { type MouseEventHandler, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from 'antd';

import { FaBars, FaXmark } from 'react-icons/fa6';
import { Portal } from '../portal';

import styles from './header.module.scss';

function SubMenu({ isOpen, close }: { isOpen: boolean; close: () => void }) {
  const handleOverlayClick: MouseEventHandler<HTMLDivElement> = (event) => {
    event.stopPropagation();
    event.preventDefault();

    if (event.currentTarget === event.target) {
      close();
    }
  };

  return (
    <div
        className={styles.subMenuContent}
      onClick={handleOverlayClick}
      // className={`${styles.menuMobileContainer} ${
      //   isOpen
      //     ? styles["menuMobileContainer--opened"]
      //     : styles["menuMobileContainer--closed"]
      // }`}
    >

        <header className={styles.nav}>
          <Image
            src="/logo.svg"
            width={120}
            height={40}
            alt="Logo Rovema Bank"
          />

          <div className={styles.menuMobileClose}>
            <Button
              type="text"
              onClick={() => close()}
              icon={<FaXmark color="#000" />}
              aria-label="Fechar menu"
            />
          </div>
        </header>

        <nav className={styles.menuMobileLinks}>
          <ul className={styles.menuMobileLinksList}>
            <li className={styles.listItem}>
              <Link href="/#">Consórcio</Link>
              <div className={styles.spacing} />
              <ul>
                <li style={{ paddingLeft: 0 }}>
                  <Link href="/#winner" onClick={close}>
                    Como utilizar
                  </Link>
                </li>
                <div className={styles.spacing} />
                <li style={{ paddingLeft: 0 }}>
                  <Link href="/#itworks" onClick={close}>
                    Como funciona
                  </Link>
                </li>
                <div className={styles.spacing} />
                <li style={{ paddingLeft: 0 }}>
                  <Link href="/#benefits" onClick={close}>
                    Vantagens
                  </Link>
                </li>
              </ul>
            </li>
            <li className={styles.listItem}>
              <Link href="/#" onClick={close}>
                Planos e parcelas
              </Link>
            </li>
            <li className={styles.listItem}>
              <Link href="/#FAQ" onClick={close}>
                Dúvidas
              </Link>
            </li>
            <li className={styles.listItem}>
              <Link href="/#credibility" onClick={close}>
                Credibilidade
              </Link>
            </li>
          </ul>
          <div className={styles.spacing} />
          <div className={styles.spacing} />
          <div className={styles.actions}>
            <Button size="large" block>
              <Link
                onClick={close}
                href="/area-do-cliente"
              >
                <span className={styles.action}>Área do cliente</span>
              </Link>
            </Button>
            <Button size="large" block type="primary">
              <Link href="/" onClick={close}>
                <span className={styles.action}>Simular consórcio</span>
              </Link>
            </Button>
          </div>
        </nav>

    </div>
  );
}

export function MenuMobile() {
  const [subMenuOpen, setSubMenuOpen] = useState(false);

  return (

      <div className={styles.menuMobile}>
        <div className={styles.menuMobileLogo}>
          <Link href="/">
            <Image
                src="/logo.svg"
                width={80}
                height={40}
                alt="Logo Rovema Bank"
            />
          </Link>
        </div>
        <div className={styles.menuMobileGroupMenu}>
          <Button
              size="small"
              block
              type="default"
              className={styles.btnClientArea}
          >
            <Link href="/area-do-cliente">
                  <span>
                    Área do Cliente
                  </span>
            </Link>
          </Button>
          <Button
              type="text"
              onClick={() => setSubMenuOpen(!subMenuOpen)}
              icon={<FaBars className={styles.menuMobileButton} />}
              aria-label="Menu"
          />
          {subMenuOpen && (
              <SubMenu isOpen={subMenuOpen} close={() => setSubMenuOpen(false)} />
          )}


        </div>


      </div>

  );
}
