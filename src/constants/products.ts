import { Component } from './content';

export const products: Array<Component> = [
  {
    key: 'Banner',
    props: {},
  },
  {
    key: 'Products',
    props: {
      products: [
        {
          name: 'Daily',
          image: '/products/dayle.jpeg',
          title: 'CREDITO A PARTIR DE:',
          price: 'R$ 242.928,00',
          description: 'Taxas a partir de 15%',
          width: 265,
          height: 177,
        },
        {
          name: 'Tector',
          image: '/products/tector.jpg',
          title: 'CREDITO A PARTIR DE:',
          price: 'R$ 448.515,90',
          description: 'Taxas a partir de 15%',
          width: 280,
          height: 210,
        },
        {
          name: 'S-Way',
          image: '/products/s-way.jpg',
          title: 'CREDITO A PARTIR DE:',
          price: 'R$ 831.827,00',
          description: 'Taxas a partir de 15%',
          width: 230,
          height: 172,
        },
      ],
    },
  },
  // {
  //   key: 'Advantages',
  //   props: {
  //     advantages: [
  //       {
  //         title: 'Compra planejada',
  //         description:
  //           'Uma compra planejada é uma compra segura, característica essencial para a renovação ou ampliação da frota. Com o consórcio, você conquista seu novo Iveco de maneira saúdavel e organizada para o seu orçamento.',
  //       },
  //       {
  //         title: 'Economia garantida',
  //         description:
  //           'Ao abrir mão do imediatismo da compra e optar pelo planejamento financeiro, você não paga juros, as parcelas são menores e você decide o prazo. Além disso, o consórcio Iveco tem uma das melhores taxas de administração do mercado.',
  //       },
  //       {
  //         title: 'Longo prazo para investir',
  //         description:
  //           'A renovação de frota exige planejamento para garantir o melhor negócio para sua empresa, e o consórcio pode te ajudar a planejar esse momento com mais tranquilidade. Com o consórcio Iveco, você escolhe o prazo ideal, com as parcelas ideais, de acordo com o seu orçamento.',
  //       },
  //     ],
  //   },
  // },
  {
    key: 'Benefits',
    props: {
      title: 'Vantagens para você aproveitar',
      items: [
        {
          src: '/benefits/pistao.png',
          label: 'Facilidade original de fábrica',
        },
        {
          src: '/benefits/trabalho-em-equipe.png',
          label: 'Equipe personalizada',
        },
        { src: '/benefits/desconto.png', label: 'Sem juros e sem entrada' },
        { src: '/benefits/aperto-de-mao.png', label: 'Segurança' },
      ],
      uppercase: true,
    },
  },
  {
    key: 'InfoCard',
    props: {
      id: 'winner',
      title: 'ENCONTRE A CONCESSIONÁRIA MAIS PRÓXIMA DE VOCÊ',
      description:
        'Você pode adquirir seu consórcio em qualquer uma das concessionárias existentes em todo o Brasil. Temos uma equipe de atendimento preparada para encontrar o plano perfeito para você. Faça uma visita e conheça nossas vantagens.',
      link: {
        label: 'BUSCAR CONCESSIONÁRIAS',
        href: 'https://www.iveco.com/brasil/encontre-um-concessionario?cidade=',
      },
      src: '/images/foto-s-way-detalhe-farol.png',
    },
  },
  {
    key: 'Action',
    props: {
      title: 'SAIBA AGORA COMO CONQUISTAR SEU NOVO IVECO',
      link: {
        label: 'FALAR COM UM ESPECIALISTA',
        href: 'https://wa.me/554133108044',
      },
    },
  },
];
