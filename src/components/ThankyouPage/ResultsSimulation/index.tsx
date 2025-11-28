"use client"
import { useEffect, useState } from "react";

import { SimulationResponse, simulation } from "../../../lib/simulationApi";

import styles from "./results-simulation.module.scss";
import Image from 'next/image';

export default function ResultsSimulation() {
  const [cards, setCards] = useState<SimulationResponse>();

  useEffect(() => {
    const fetchData = async () => {
      await getCardsData();
    };

    fetchData();
  }, []);

  async function getCardsData() {
    const formData = JSON.parse(
      decodeURIComponent(
        document.cookie
          .split("; ")
          .find((row) => row.startsWith("formData="))
          ?.split("=")[1] || "null"
      )
    );

    const { data: simulationData } = await simulation(formData);

    setCards(simulationData);
  }

  const bestOffer = cards?.data?.consortiumOffers?.reduce((best, current) => {
    return current.installment.value < best.installment.value ? current : best;
  });

  return (
    <div className={styles["results-wrapper"]}>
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

      <header>
        <h1>Resultado da Simulação</h1>
        <h2>Escolha o melhor caminho para o seu sonho!</h2>
        <p>
          Viu como fica o seu plano? É coisa de loko! Aqui estão as melhores opções de valores para investir no seu sonho e aproveitar as condições ideais do {" "}
          <strong>Consórcio do Ratinho.</strong>
        </p>
      </header>

      <div className={styles["results-cards"]}>
        {cards?.data?.consortiumOffers?.map((card) => (
          <article
            className={`${styles["results-card"]} ${
              card.id === bestOffer?.id ? styles.highlighted : ""
            }`}
            key={card.id}
          >
            {card.id === bestOffer?.id ? (
              <div className={styles["highlight"]}>
                <svg width="18" height="16" viewBox="0 0 18 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M1.39797 8.2773L9 16L16.6021 8.2773C17.4971 7.36799 18 6.1347 18 4.84873V4.63125C18 2.07349 15.9589 0 13.4412 0C12.0562 0 10.7464 0.639531 9.88122 1.73813L9 2.85714L8.11878 1.73813C7.25363 0.639531 5.9438 0 4.55888 0C2.04109 0 0 2.07349 0 4.63125V4.84873C0 6.1347 0.502864 7.36799 1.39797 8.2773Z" fill="white"/>
                </svg>

                O MAIS VENDIDO
              </div>
            ) : null}

            <div className={styles["results-card-header"]}>
              <p>
                <strong>Prazo do Plano</strong> <br />
                <span>{card.installment.monthsTotal}</span> meses
              </p>
              <p>
                <strong>Taxa adm.</strong> <br />
                <span>{(card.administrationFee * 100).toFixed(2)}%</span>
              </p>
            </div>

            <div className={styles["results-card-content"]}>
              <p>Valor do crédito</p>
              <h3>
                R${" "}
                <strong>
                  {card.amount.toLocaleString("pt-BR", {
                    minimumFractionDigits: 0,
                  })}
                  ,
                </strong>
                00
              </h3>
            </div>

            <div className={styles["results-card-installment"]}>
              <p>Parcelas a partir de</p>

              <h3>
                R${" "}
                <strong>
                  {card.installment.reducedValue.toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
                  })}
                </strong>
                *
              </h3>
            </div>

            <div className={styles["results-card-links"]}>
              <a
                type="button"
                target="_blank"
                href={`${process.env.NEXT_PUBLIC_ECOMMERCE_APP}/?id=${card?.id}&simulationId=${cards?.data?.id}`}
              >
                Contratar 100% Digital
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=551150391341"
                target="_blank"
                type="button"
              >
                Falar com Especialista
              </a>
            </div>

            <footer>
              <p>
                A parcela do consórcio inclui o fundo comum (crédito) e uma taxa
                de administração de {(card.administrationFee * 100).toFixed(2)}
                %. Para veículos, há também um fundo de reserva de{" "}
                {(card.reserveFundFee * 100).toFixed(2)}%. Os valores serão
                corrigidos, anualmente, pelo índice do segmento.
              </p>
            </footer>
          </article>
        ))}
      </div>
    </div>
  );
}
