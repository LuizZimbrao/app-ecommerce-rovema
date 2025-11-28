import { Component } from "./content";

export const home: Array<Component> = [
  {
    key: "Simulation",
    props: {},
  },

  {
    key: "InfoCard",
    props: {
      id: "winner",
      title: "O Caminho mais inteligente para a sua conquista!",
      subtitle: "Todos somos um!",
      description: `O seu objetivo não é maior do que a sua capacidade de
      conquistá-lo! Chegou o Consórcio do São Paulo FC, uma
      forma facilitada, segura e 100% digital de você planejar a
      compra do veículo que mais deseja.
      Invista com parcelas que cabem no seu bolso, pague sem
      juros, sem entrada e faça parte do nosso hall da fama que
      mais apoia o Tricolor.
      Você grandioso por inteiro com o clube que mais coleciona
      grandes vitórias. Encontre o seu plano e vamos lá, vamos em
      direção à próxima conquista!`,
      link: {
        label: "Simule um Plano",
        href: "#",
      },
      src: "/images/winner.png",
      reverse: true,
    },
  },

  {
    key: "ItWorks",
    props: {
      title: "Como funciona o Consórcio do São Paulo FC?",
      cards: [
        {
          title: "Escolha seu plano",
          text: `Avanti na sua conquista!<br/>Simule os valores da sua cota por valor de parcela ou crédito e
            escolha a opção que mais se adapta ao seu objetivo.`,
          image: {
            src: "/it-works/image1.png",
            alt: "Escolha seu plano",
            fill: true,
          },
        },
        {
          title: "Contribua mensalmente",
          text: `Pague as parcelas em dia e participe dos sorteios mensais das Assembleias para ficar sempre
            ligado no andamento da sua carta de crédito.`,
          image: {
            src: "/it-works/image2.png",
            alt: "Contribua mensalmente",
            fill: true,
          },
        },
        {
          title: "Resultados e assembleias",
          text: "Acompanhe os sorteios de contemplação ou ofereça lances em diferentes modalidades para buscar antecipar sua conquista.",
          image: {
            src: "/it-works/image3.png",
            alt: "Assembleias",
            fill: true,
          },
        },
        {
          title: "Hora da contemplação",
          text: "Você canta e vibra!<br/>Com o crédito em mãos, você define como quer utilizá-lo e já pode comprar À VISTA o seu veículo novo ou seminovo.",
          image: {
            src: "/it-works/image4.png",
            alt: "Hora da contemplação",
            fill: true,
          },
        },
      ],
    },
  },
  {
    key: "Benefits",
    props: {
      title: "Como utilizar seu crédito?",
      items: [
        {
          label: "Veículos novos e seminovos",
          customIcon: "CarSide",
        },
        {
          customIcon: "Motorcycle",
          label: "Motos",
        },
        { customIcon: "TruckMoving", label: "Veículos pesados" },
        { customIcon: "Ship", label: "Embarcações e motores náuticos" },
      ],
      uppercase: true,
    },
  },
  {
    key: "Plans",
    props: {
      title: "Plano é o que não falta!",
      subtitle: "Escolha o melhor plano para o seu bolso e conquiste com Rovema Bank. Compare o valor das parcelas e faça a diferença com quem realiza de verdade.",
    },
  },
  {
    key: "Combined",
    props: {
      title: "Quem já conquistou, assina embaixo!",
      subtitle: "A opinião de quem faz Rovema Bank também conta. Veja os depoimentos de nossos clientes.",
    },
  },

];
