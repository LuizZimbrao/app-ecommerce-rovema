"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import styles from "./header.module.scss";

type SubmenuProps = {
  isOpen: boolean;
  onOpen: () => void;
};

export function Submenu({ isOpen, onOpen }: SubmenuProps) {
  const router = useRouter();

  const handleProductClick = (productName: string) => {
    router.push(`/products?selected=${productName}`, { scroll: false });
  };

  return (
    <div className={styles.submenu} onMouseEnter={onOpen}>
      <div className={styles.menuItem}>Produtos</div>

      {isOpen && (
        <ul className={styles.submenuContainer}>
          <li onClick={() => handleProductClick("Daily")}>
            <span className={styles.submenuItem}>
              <small>
                <b>Daily</b>
              </small>
              <Image
                src="/products/dayle.jpeg"
                alt="Dayle"
                width={180}
                height={120}
              />
            </span>
          </li>
          <li onClick={() => handleProductClick("Tector")}>
            <span className={styles.submenuItem}>
              <small>
                <b>Tector</b>
              </small>
              <Image
                src="/products/tector.jpg"
                alt="Tector"
                width={175}
                height={131}
              />
            </span>
          </li>
          <li onClick={() => handleProductClick("S-Way")}>
            <span className={styles.submenuItem}>
              <small>
                <b>S-Way</b>
              </small>
              <Image
                src="/products/s-way.jpg"
                alt="S-Way"
                width={150}
                height={112}
              />
            </span>
          </li>
        </ul>
      )}
    </div>
  );
}
