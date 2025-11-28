"use client";
import React, { useEffect, useState } from "react";
import { Anton } from "next/font/google";
import { Image } from "antd";

import { Advantages } from "../advantages";
import FAQ from "../faq";
import { CustomCard } from "../custom-card";
import image from "../../../public/images/saopaulo.png";

import styles from "./combined.module.scss";
import { Credibility } from "../credibility";

const items = [
  {
    label: "Como funciona o consórcio de veículos?",
    text: "Não é financiamento nem empréstimo. Você escolhe um valor de crédito, investe em uma parcela mensalmente e, através de sorteio ou lance, é contemplado com o crédito escolhido.",
  },
  {
    label: "Quais as possibilidades de uso do crédito?",
    text: `
      Você poderá escolher entre diversas categorias, sendo elas: <strong>veículo automotor, aeronave, embarcação, máquinas e equipamentos</strong>. Para adquirir o veículo, ele deverá estar dentro do prazo – o ano de fabricação. Os prazos são:

      • Veículos – até 8 anos;
      • Motos e barcos – até 5 anos;
      • Caminhões, implementos rodoviários, ônibus, aeronave e helicóptero – até 10 anos.
      Também tem as embarcações, máquinas e equipamentos, com diversas oportunidades:
      • Embarcações – Jet-skis, lanchas e barcos – somente novos com garantia suplementar.;
      • Equipamentos – Equipamentos industriais, equipamentos para construção civil, equipamentos navais, motores estacionários, marítimos, grades agrícolas, guindastes, geradores e bombas para postos artesanais – somente novos com garantia suplementar.;
      • Máquinas – Tratores, máquinas de implementos agrícolas, maquinário de frigorífico, lava-car e máquinas têxteis – somente novos com garantia suplementar.
    `,
  },
  {
    label:
      "Quais documentos são necessários para adquirir uma cota de consórcio?",
    text: "Para adquirir sua cota de consórcio, você precisará apresentar um documento oficial de identificação em que apareça o CPF. Caso você seja estrangeiro, precisará apresentar o CPF e o RNE (Registro Nacional Estrangeiro) ou o passaporte.",
  },
  {
    label: "O consórcio possui automóveis predefinidos?",
    text: "Não. Você, consorciado, faz a escolha do veículo e pode optar pela marca que preferir! De acordo com os valores definidos no consórcio.",
  },

];

const roboto = Anton({
  subsets: ["latin"],
  weight: "400",
});

type CombinedProps = {};

export function Combined(props: CombinedProps) {
  const [ratinhoHover, setRatinhoHover] = useState(false);

  useEffect(() => {
    if (ratinhoHover) {
      const timer = setTimeout(() => {
        setRatinhoHover(false);
      }, 10000); // 10 segundos

      return () => clearTimeout(timer); // limpa o timer se desmontar antes
    }
  }, [ratinhoHover]);

  return (
    <div className={styles.container}>
      <div className={styles.background} />
      <Advantages />
      <Credibility />
      <div className={styles.content}>
        <div className={styles.contentPartnership}>
          <div className={styles.ratinhoWrapper}>
            <Image
              preview={false}
              alt="Ratinho"
              src={
                ratinhoHover
                  ? "/images/ratinho-dancando.png"
                  : "/images/ratinho-legal.png"
              }
              width={427}
              height={427}
              className={styles.ratinho}
              onMouseEnter={() => setRatinhoHover(true)}
            />
          </div>

          <div className={styles.message}>
            <h1>Esse, até o ratinho confia!</h1>
            <p>
              Uma parceria entre o Grupo Massa e a Ademicon – a maior
              administradora independente de consórcio do Brasil. A partir dessa
              parceria sólida, já realizamos o sonho de milhares de clientes. 
              <br />
              Vem realizar com a gente! 
            </p>
            <div className={styles.imageContainer}>
              <Image
                src="/marcas.png"
                width={285}
                height={46}
                preview={false}
              />
            </div>
          </div>
        </div>
        <br />
        <div id='faq' className={`container ${styles.faq}`}>
            <h1>Dúvidas Frequentes</h1>
          <FAQ
            items={items}
            link={{
              href: "/perguntas-frequentes",
              label: "Ainda com dúvidas?",
            }}
          />
        </div>
      </div>
    </div>
  );
}
