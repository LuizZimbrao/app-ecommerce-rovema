'use client';
import Image from "next/image";
import { Button, Carousel, CarouselProps } from "antd";

import type { IconType } from "react-icons";

import { IconsKey } from "@/icons/content";
import { ICONS } from "@/icons";

import styles from "./benefits.module.scss";
import { BorderBottomOutlined, DownOutlined } from "@ant-design/icons";
import { useEffect, useRef, useState } from "react";

type BenefitsProps = {
  title?: string;
  link?: {
    label: string;
    href: string;
  };
  items: {
    src?: string;
    customIcon?: IconsKey;
    Icon?: IconType;
    label: string;
  }[];
  uppercase: boolean;
};

export function Benefits({ title, link, items, uppercase }: BenefitsProps) {
  const [ratinhoHover, setRatinhoHover] = useState(false);

  useEffect(() => {
    if (ratinhoHover) {
      const timer = setTimeout(() => {
        setRatinhoHover(false);
      }, 10000); // 10 segundos

      return () => clearTimeout(timer); // limpa o timer se desmontar antes
    }
  }, [ratinhoHover]);

  const stepsContainerRef = useRef<HTMLDivElement>(null);
  const simulateButtonRef = useRef<HTMLButtonElement>(null);

  const scrollToSimulateButton = () => {
    const container = stepsContainerRef.current;
    const button = simulateButtonRef.current;

    if (container && button) {
      const buttonOffset = button.offsetTop;
      container.scrollTo({
        top: buttonOffset,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="benefits" className={`container ${styles.container}`}>
      <div className={styles.content}>
        <h1>
          Você planeja, a gente <br /> <b>faz do seu jeito!</b>
        </h1>
        <p className={styles.subtitle}>
          Comece a investir no seu futuro com um passo a passo simples. É 100%
          online, com vantagens de cair o queixo! 
        </p>
        <div ref={stepsContainerRef} className={styles.contentSteps}>
          <div className={styles.step}>
            <h1 className={styles.number}>1</h1>
            <div className={styles.description}>
              <b>Escolha um Plano</b>
              <p>
                São diversos planos para você escolher aquele que melhor se
                adequa à sua realidade e ao seu orçamento.
              </p>
            </div>
          </div>
          <div className={styles.step}>
            <h1 className={styles.number}>2</h1>
            <div className={styles.description}>
              <b>Pague mensalmente</b>
              <p>
                Você escolhe a melhor parcela para o seu bolso e contribui
                mensalmente para participar das Assembleias.
              </p>
            </div>
          </div>
          <div className={styles.step}>
            <h1 className={styles.number}>3</h1>
            <div className={styles.description}>
              <b>Contemplação</b>
              <p>
                Todo mês, uma ou mais pessoas são contempladas por meio de
                lances ou sorteios com resultado pela Loteria Federal.
              </p>
            </div>
          </div>
          <div className={styles.step}>
            <h1 className={styles.number}>4</h1>
            <div className={styles.description}>
              <b>Realize seu sonho</b>
              <p>
                Depois de contemplado, utilize o crédito à vista para adquirir o
                seu carro, moto, caminhão, barco, fazer viagem, estudar fora e
                muito mais!
              </p>
            </div>
          </div>
          <Button
            ref={simulateButtonRef}
            className={styles.linkButton}
            href="#"
          >
            Simular Consórcio
          </Button>
        </div>
        <div className={styles.indication}>
          <button onClick={scrollToSimulateButton}>
            <DownOutlined />
          </button>
        </div>

        <Image
          alt="Rovema Bank"
          src="/decoration/rovemabank.svg"
          width={600}
          height={205}
          className={styles.rovemabank}
        />
        <Image
          alt="Ratinho"
          src={
            ratinhoHover
              ? "/images/ratinho-comemoracao.png"
              : "/images/ratinho-chocado.png"
          }
          width={570}
          height={570}
          className={styles.ratinho}
          onMouseEnter={() => setRatinhoHover(true)}
        />
      </div>
    </section>
  );
}
