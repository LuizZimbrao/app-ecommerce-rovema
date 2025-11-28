'use client';
import Image from "next/image";
import { Button, Carousel, Rate } from "antd";
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import styles from "./advantages.module.scss";
import { useRef } from "react";

interface Plan {
  stars: number;
  description: string;
  key: string;
}

export function Advantages() {
  const carouselRef = useRef<any>(null);

  const items: Plan[] = [
    {
      stars: 5,
      description:
        "Estou achando o consórcio Rovema Bank uma maravilha! O pessoal é muito atencioso, o atendimento é excelente, muito prestativo. O que me levou ao consórcio foi o Ratinho, sou fã dele e assisto todos os dias o programa, ele é uma pessoa exemplar aqui no Brasil. Quando você vai escolher fazer um consórcio o mais importante é a confiança!",
      key: "Ademir S.",
    },
    {
      stars: 5,
      description:
        "Comprei o consórcio do Ratinho por ele ser uma pessoa idônea e porque gosto dele. Além do preço que é legal, é diferente dos outros consórcios! O atendimento que tive desde o começo também foi um diferencial.",
      key: "Solange B.",
    },
    {
      stars: 5,
      description:
          "Cheguei até o Rovema Bank através do nome muito forte do Ratinho, confio nele e na palavra dele. Fui muito bem atendida, a equipe é muito prestativa, competente e me explicaram tudo o que precisava saber. Tenho certeza que eu fiz uma boa escolha para trocar de carro, o Rovema Bank é uma maneira boa, sem juros e confiável.",
      key: "Cely C.",
    },
    {
      stars: 5,
      description:
          "Esse é o meu primeiro consórcio, então ainda estou aprendendo como funciona. Mas estou gostando muito, pois ficou dentro do meu orçamento, com uma carta de crédito razoável. E com o aval do Carlos Massa, o Ratinho, passa muita credibilidade e confiança.",
      key: "Anderson J.",
    },
    {
      stars: 5,
      description: "Escolhi o Consórcio Rovema Bank pelo atendimento eficiente, prestativo e esclarecedor. Fiz várias cotações para que eu pudesse escolher a melhor opção. Pesquisei outras alternativas, mas ao buscar informações, não encontrava muita garantia. O Consórcio Rovema Bank foi o que mais me transmitiu segurança, além da credibilidade do Ratinho, a quem admiro muito.",
      key: "Teresa D.",
    },
  ];

  return (
    <section id="benefits" className={styles.container}>
      <div className={styles.content}>
        <Image
          src="/logo-consorcio.png"
          alt="Logo do consórcio"
          width={286}
          height={45}
          className={styles.logo}
        />

        <div className={styles.advantages}>
          <div className={styles.text}>
            <h1>Quem já conquistou, <br className={styles.advantagesTextBreak} />  assina embaixo!</h1>
            <p>
              A opinião de quem faz Rovema Bank também <br className={styles.AdvantagesTextDescriptionBreak} /> conta. Veja os depoimentos de
              nossos <br className={styles.AdvantagesTextDescriptionBreak} />  clientes.
            </p>
            <div className={styles.buttonWrapper}>
              <Button className={styles.linkButton} href="#">Conquiste já!</Button>
            </div>
            <Image
              src="/logo-consorcio.png"
              alt="Logo do consórcio"
              width={400}
              height={70}
              className={styles.logoMobile}
            />
          </div>

          <div className={styles.carouselWrapper}>
            <button
              className={styles.arrowLeft}
              onClick={() => carouselRef.current?.prev()}
            >
              <LeftOutlined />
            </button>

            <Carousel
              ref={carouselRef}
              dots={true}
              slidesToShow={2}
              slidesToScroll={1}
              infinite={false}
              className={styles.carousel}
              responsive={[
                {
                  breakpoint: 1024,
                  settings: {
                    slidesToShow: 2,
                  },
                },
                {
                  breakpoint: 768,
                  settings: {
                    slidesToShow: 1,
                  },
                },
              ]}
            >
              {items.map(({ stars, key: name, description }) => (
                <div key={name}>
                  <div className={styles.item}>
                    <Rate disabled defaultValue={stars} />
                    <p>{description}</p>
                    <strong>{name}</strong>
                  </div>
                </div>
              ))}
            </Carousel>

            <button
              className={styles.arrowRight}
              onClick={() => carouselRef.current?.next()}
            >
              <RightOutlined />
            </button>
          </div>
          <Button className={styles.linkButtonMobile} href='#'>Conquiste já!</Button>
        </div>
      </div>
    </section>
  );
}
