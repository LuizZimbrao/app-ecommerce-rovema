import Image from "next/image";

// import Background from "@/../public/it-works/itworks.png";

import styles from "./credibility.module.scss";

type CredibilityProps = {};

export function Credibility({}: CredibilityProps) {
  return (
    <div className={styles.container}>
      <h1>Sobre a Ademicon</h1>
      <div className={styles.credibility} id="credibility">
        <div className={styles.item}>
          <strong>
            <span>+</span> 360 <span>mil</span>
          </strong>
          clientes já realizaram <br /> seus sonhos
        </div>

        <div className={styles.item}>
          <strong>
            <span>+</span> R$ 96,9 <span>bi</span>
          </strong>
          créditos <br /> comercializados
        </div>

        <div className={styles.item}>
          <strong>
            <span>+</span> 616 <span>mil</span>
          </strong>
          cotas <br /> comercializadas
        </div>

        <div className={styles.item}>
          <span className={styles.lastSpan}>28</span>
          marcas <br /> administradas
        </div>
      </div>
    </div>
  );
}
