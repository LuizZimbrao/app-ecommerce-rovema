import Image from "next/image";

import styles from "./perguntas-frequentes.module.scss";
import { ArrowDown } from "../../icons/arrow";
import Link from 'next/link';

type BannerProps = {
  title?: string;
  details?: Array<{
    title: string;
    Icon: string;
  }>;
};

export function Banner({ title, details }: BannerProps) {
  return (
    <div className={`container ${styles.container}`}>
      <Image
        src="/decoration/p-opacity.png"
        alt="Área do cliente"
        width={318}
        height={416}
        className={styles.pop}
      />
      <Image
        src="/decoration/o-opct.png"
        alt="POP"
        width={403}
        height={392}
        className={styles.o}
      />
      <Image
        src="/decoration/p-opct.png"
        alt="POP"
        width={358}
        height={416}
        className={styles.p}
      />
      <div className={styles.content}>
        {title && <h1 className={styles.title}>{title}</h1>}
        <div className={styles.contentCards}>
          {details?.map((item, index) => (
            <div key={index} className={styles.card}>
              <Image
                src={item.Icon}
                alt="Icon"
                width={50}
                height={50}
                className={styles.icon}
              />
              <span
                className={styles.text}
                dangerouslySetInnerHTML={{ __html: item.title }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
