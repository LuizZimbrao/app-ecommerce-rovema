"use client";

import useEmblaCarousel from "embla-carousel-react";
import { useEffect, useState, useCallback } from "react";
import styles from "./reviews.module.scss";
import Image from 'next/image';

export default function ReviewsAndRatings() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi]
  );

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;

    setScrollSnaps(emblaApi.scrollSnapList());
    emblaApi.on("select", () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    });
  }, [emblaApi]);

  const reviews = [
    {
      stars: 5,
      text: "Estou achando o consórcio Rovema Bank uma maravilha! O pessoal é muito atencioso, o atendimento é excelente, muito prestativo. O que me levou ao consórcio foi o Ratinho, sou fã dele e assisto todos os dias o programa, ele é uma pessoa exemplar aqui no Brasil. Quando você vai escolher fazer um consórcio o mais importante é a confiança!",
      author: "Ademir S.",
    },
    {
      stars: 5,
      text: "Comprei o consórcio do Ratinho por ele ser uma pessoa idônea e porque gosto dele. Além do preço que é legal, é diferente dos outros consórcios! O atendimento que tive desde o começo também foi um diferencial.",
      author: "Solange B.",
    },
    {
      stars: 5,
      text: "Cheguei até o Rovema Bank através do nome muito forte do Ratinho, confio nele e na palavra dele. Fui muito bem atendida, a equipe é muito prestativa, competente e me explicaram tudo o que precisava saber. Tenho certeza que eu fiz uma boa escolha para trocar de carro, o Rovema Bank é uma maneira boa, sem juros e confiável.",
      author: "Cely C.",
    },
    {
      stars: 5,
      text: "Esse é o meu primeiro consórcio, então ainda estou aprendendo como funciona. Mas estou gostando muito, pois ficou dentro do meu orçamento, com uma carta de crédito razoável. E com o aval do Carlos Massa, o Ratinho, passa muita credibilidade e confiança.",
      author: "Anderson J.",
    },
    {
      stars: 5,
      text: "Escolhi o Consórcio Rovema Bank pelo atendimento eficiente, prestativo e esclarecedor. Fiz várias cotações para que eu pudesse escolher a melhor opção. Pesquisei outras alternativas, mas ao buscar informações, não encontrava muita garantia. O Consórcio Rovema Bank foi o que mais me transmitiu segurança, além da credibilidade do Ratinho, a quem admiro muito.",
      author: "Teresa D.",
    },
  ];

  return (
    <section className={styles["reviews-wrapper"]}>
      <Image
        width={286}
        height={45}
        src="/logo-consorcio.png"
        alt="Logo Rovema Bank"
        loading="lazy"
        className={styles["logo-desktop"]}
      />

      <div className={styles["reviews-content"]}>
        <div className={styles["reviews-text"]}>
          <h2>
            Quem já conquistou,
            <br />
            assina embaixo!
          </h2>
          <p>
            A opinião de quem faz Rovema Bank também conta. Veja os depoimentos de
            nossos clientes.
          </p>
          <button className={styles["button-desktop"]} type="button">Conquiste já!</button>
        </div>

        <Image
          width={286}
          height={45}
          src="/logo-consorcio.png"
          alt="Logo Rovema Bank"
          loading="lazy"
          className={styles["logo-mobile"]}
        />
        
        <div className={styles["reviews-carousel"]}>
          <div className={styles["embla"]} ref={emblaRef}>
            <div className={styles["embla__container"]}>
              {reviews.map((item, index) => (
                <div className={styles["embla__slide"]} key={index}>
                  <div className={styles["reviews-card"]}>
                    <div className={styles["stars"]}>
                      {Array.from({ length: item.stars }).map((_, i) => (
                        <span key={i}>★</span>
                      ))}
                    </div>
                    <p className={styles["text"]}>{item.text}</p>
                    <p className={styles["author"]}>{item.author}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            className={styles["carousel-button-next"]}
            onClick={scrollNext}
            aria-label="Avançar"
          >
            <svg
              width="8"
              height="16"
              viewBox="0 0 8 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M0.292893 0.334735C0.683417 -0.111578 1.31658 -0.111578 1.70711 0.334735L7.70711 7.19188C8.09763 7.63819 8.09763 8.36181 7.70711 8.80812L1.70711 15.6653C1.31658 16.1116 0.683417 16.1116 0.292893 15.6653C-0.0976311 15.219 -0.0976311 14.4953 0.292893 14.049L5.58579 8L0.292893 1.95098C-0.0976311 1.50467 -0.0976311 0.781049 0.292893 0.334735Z"
                fill="white"
              />
            </svg>
          </button>

          <div className={styles["embla__dots"]}>
            {scrollSnaps.map((_, index) => (
              <button
                key={index}
                onClick={() => scrollTo(index)}
                className={`${styles["dot"]} ${
                  index === selectedIndex ? styles["is-active"] : ""
                }`}
                aria-label={`Ir para slide ${index + 1}`}
              />
            ))}
          </div>

          <button className={styles["button-mobile"]} type="button">Conquiste já!</button>
        </div>
      </div>
    </section>
  );
}
