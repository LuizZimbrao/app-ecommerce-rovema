'use client';
import Image, { ImageProps } from "next/image";
import styles from "./it-works.module.scss";
import { Button } from "antd";
import { useRef } from "react";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";

type ItWorksProps = {
  title: string;
  cards: {
    title: string;
    text: string;
    image: ImageProps;
  }[];
};

export function ItWorks({ cards, title }: ItWorksProps) {
  const benefitsRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    benefitsRef.current?.scrollBy({ left: -320, behavior: "smooth" });
  };

  const scrollRight = () => {
    benefitsRef.current?.scrollBy({ left: 320, behavior: "smooth" });
  };

  return (
    <section id="itworks" className={`container ${styles.container}`}>
      <p className={styles.titleMobile}>
        Com Rovema Bank
        <br />
        <b>você conquista!</b>
      </p>
      <Image
        alt="con"
        src="/decoration/con-rovemabank.png"
        width={1920}
        height={501}
        className={styles.decoration}
      />
      <div className={styles.contentContainer}>
        <div className={styles.content}>
          <div className={styles.titleContainer}>
            <p className={styles.title}>
              Com Rovema Bank
              <br />
              <b>você conquista!</b>
            </p>
            <p className={styles.subtitle}>
              Aqui a gente mata os juros e faz a diferença! Tudo pra você ficar
              mais tranquilo na hora de trocar ou comprar um veículo 0km, uma
              moto, ou até realizar viagens, reformas e serviços diversos.
              Sonhar não custa, realizar menos ainda com Rovema Bank!
            </p>
            <Button className={styles.linkButton} href="#">
              Simular Consórcio
            </Button>
          </div>
          <Image
            alt="segmentos"
            src="/it-works/segments.png"
            width={716}
            height={420}
            className={styles.segmentsImage}
          />
        </div>
        <div className={styles.contentBenefits} ref={benefitsRef}>
          <div className={styles.benefits}>
            <Image
              src="/icons/interest-white.svg"
              alt="Sem Juros"
              width={40}
              height={40}
            />
            <p>
              <b>Sem</b> <br />
              Juros
            </p>
          </div>
          <div className={styles.benefits}>
            <Image
              src="/icons/input-white.svg"
              alt="Sem Entrada"
              width={40}
              height={40}
            />
            <p>
              <b>Sem</b> <br />
              Entrada
            </p>
          </div>
          <div className={styles.benefits}>
            <Image
              src="/icons/fees-white.svg"
              alt="Menores Taxas"
              width={40}
              height={40}
            />
            <p>
              <b>Menores</b> <br />
              Taxas
            </p>
          </div>
          <div className={styles.benefits}>
            <Image
              src="/icons/safe.svg"
              alt="Seguro Garantido"
              width={40}
              height={40}
            />
            <p>
              <b>Seguro</b> <br />
              Garantido
            </p>
          </div>
        </div>

        <div className={styles.carouselControls}>
          <button onClick={scrollLeft}>
            <LeftOutlined />
          </button>
          <button onClick={scrollRight}>
            <RightOutlined />
          </button>
        </div>
        <div className={styles.toppingMobile}>
          <p className={styles.subtitleMobile}>
            Aqui a gente mata os juros e faz a  diferença! Tudo pra você ficar
            mais tranquilo na hora de trocar ou comprar um veículo 0km, uma
            moto, ou até realizar viagens, reformas e serviços diversos. Sonhar
            não custa, realizar menos ainda com Rovema Bank!
          </p>
          <Button className={styles.linkButtonMobile} href="#">
            Simular Consórcio
          </Button>
        </div>
      </div>
    </section>
  );
}
