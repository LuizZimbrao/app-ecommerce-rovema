import Image from "next/image";
import styles from "./save-simulation.module.scss";

export default function SaveSimulation() {
  return (
    <div className={`${styles["save-simulation-wrapper"]}`}>
      <Image
        alt="Ratinho"
        src="/images/ratinho-apresentação.png"
        width={340}
        height={340}
        className={styles.ratinho}
      />


      <div className={styles["save-simulation-content"]}>
        <Image
          width={125}
          height={38}
          src="/logo-thankyoupage.png"
          alt="Logo Rovema Bank"
          loading="lazy"
          className={styles["logo-mobile"]}
        />

        <h1>
          Baixe sua simulação e <span>siga com seu plano!</span>
        </h1>

        <p>
          Salve as opções de parcelamento e consulte quando quiser.
          <span>Seu sonho está cada vez mais perto!</span>
        </p>

        <div className={styles["save-simulation-button-container"]}>
          <Image
            width={125}
            height={38}
            src="/logo-thankyoupage.png"
            alt="Logo Rovema Bank"
            loading="lazy"
            className={styles["logo-desktop"]}
          />

          <button>Baixar simulação</button>
        </div>
      </div>
    </div>
  );
}
