import { Component } from "./content";

export const faq: Array<Component> = [
  {
    key: "FAQ",
    props: {
      title: "Perguntas frequentes",
      id: "FAQ",
      noBorder: true,
      items: [
        {
          label: "Como funciona o consórcio de veículos?",
          text: "Financiamento? Empréstimo? Esquece isso! O consórcio de veículos é totalmente diferente, e funciona da seguinte forma: você, consorciado, adquire uma cota, paga parcelas mensais e, através de sorteio ou lance, é contemplado com o crédito escolhido.",
        },
        {
          label: "Quais as possibilidades de uso do crédito?",
          text: `
          Você poderá escolher entre diversas categorias, sendo elas: <b>veículo automotor, aeronave, embarcação, máquinas e equipamentos.</b> Para adquirir o veículo, ele deverá estar dentro do prazo – o ano de fabricação. Os prazos são:
           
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
        {
          label: "O consórcio tem fundo de reserva? ",
          text: "Sim. O fundo de reserva é de 1% no prazo total do grupo e funciona como uma arrecadação extra para cobrir despesas previstas e emergenciais.",
        },
        {
          label: "Em quanto tempo posso ser contemplado? ",
          text: "Você, consorciado, concorre desde a primeira assembleia, porém, não há como prever quando a cota será contemplada. Para manter ativas as chances nos sorteios e poder realizar a oferta de lances, as parcelas precisam sempre ser pagas até a data de vencimento.",
        },
        {
          label: "O grupo é composto por quantas cotas? ",
          text: "Os grupos existentes hoje são formados por 1.000 cotas.",
        },
        {
          label: "Qual é a idade mínima para fazer um consórcio? ",
          text: "Para aquisição da cota, você deve ter no mínimo 16 anos e ser emancipado. No entanto, no momento do faturamento do bem, precisa estar com 18 anos completos.",
        },
        {
          label: "O que é categoria? ",
          text: `
            É o crédito acrescido da taxa administrativa e fundo de reserva, que serve como base para o cálculo de todos os lances e parcelas.
            Exemplo – Crédito de R$50.000,00
            TAXA ADMINISTRATIVA 14% = R$ 7.000,00
            FUNDO DE RESERVA 1% = R$ 500,00
            Total da categoria: R$ 57.500,00
          `,
        },
        {
          label: "Quais são as formas de contemplação? ",
          text: "Você pode ser contemplado via: sorteios, lance livre, lance limitado (40% da categoria) e lance fixo (25% da categoria). São muitas oportunidades!",
        },
        {
          label: "O lance pode ser embutido? ",
          text: "Sim, em todas as modalidades, mas só é possível embutir 50% do valor ofertado.",
        },
        {
          label: "Como é feito o sorteio? ",
          text: "O sorteio é realizado mensalmente, em datas previamente estipuladas no calendário anual do consórcio. Para definir os contemplados, os grupos de consórcio usam os resultados da extração da Loteria Federal, utilizando a centena, a dezena e a unidade, que equivalem aos números das cotas.",
        },
        {
          label:
            "Os valores dos créditos e das parcelas são fixos ou existe alguma correção? ",
          text: "O crédito até a contemplação e, proporcionalmente, a parcela são atualizados pelo INPC (Índice Nacional de Preços ao Consumidor). Essa correção possibilita que você, consorciado, mantenha seu poder de compra, mesmo quando contemplado a médio ou longo prazo. O reajuste ocorre anualmente, de acordo com o mês previamente estipulado em contrato. Após a contemplação, as parcelas permanecem sendo corrigidas pelo mesmo índice, porém, o crédito até o resgate fica aplicado em um fundo de investimento com correção diária.",
        },
        {
          label: "Qual é o percentual da taxa de administração? ",
          text: "Os grupos existentes hoje possuem taxa de administração de 14% no prazo total.",
        },
        {
          label: "Existe outra taxa? ",
          text: "Sim, existe o fundo de reserva de 1%, citado anteriormente.",
        },
        {
          label: "Quando é o vencimento da parcela? ",
          text: "Todo dia 7 de cada mês.",
        },
        {
          label: "Como é calculada a oferta de lance? ",
          text: `
          O lance é calculado sobre a categoria. Veja os exemplos abaixo:
           <b>Lance: Fixo Crédito:</b> R$50.000,00 <b>Categoria:</b> R$57.500,00 <b>Percentual:</b> 25% <b>Valor:</b> R$14.375,00 <b>Embutido:</b> R$7.187,50 <b>Pago:</b> R$7.187,50
           <b>Lance: Limitado Crédito:</b> R$50.000,00 <b>Categoria:</b> R$57.500,00 <b>Percentual:</b> 40% <b>Valor:</b> R$23.000,00 <b>Embutido:</b> R$11.500,00 <b>Pago:</b> R$11.500,00
           
          Créd. líquido: R$42.812,50
          Parcela: R$575,00
          Prazo (meses): 75
           
          Créd. líquido: R$38.500,00
          Parcela: R$575,00
          Prazo (meses): 60
          `,
        },
        {
          label:
            "O que acontece se a oferta de lance empatar ou for igual à de outro cliente? ",
          text: "O desempate é feito pelo resultado do primeiro prêmio da extração da Loteria Federal. É contemplada a cota que mais se aproximar do número da extração.",
        },
        {
          label: "É possível dar um veículo como lance? ",
          text: "Não. O lance só pode ser quitado com recursos próprios ou, ainda, descontando 50% do valor total do lance do crédito em qualquer modalidade.",
        },
        {
          label: "O consórcio tem juros? ",
          text: "Não. Somente a taxa administrativa e o fundo de reserva.",
        },
        {
          label: "É possível reduzir o crédito antes da contemplação? ",
          text: "Não. No consórcio de veículos não é permitido a redução do crédito, apenas o aumento antes da contemplação.",
        },
        {
          label: "O que é parcela reduzida? ",
          text: "É a parcela paga em 0,7% da categoria. A composição da parcela que corresponde à categoria é: fundo comum + taxa administrativa + fundo de reserva. O fundo comum é o valor que o cliente paga pelo crédito contratado, que é utilizado para contemplar os consorciados do grupo. Já a taxa administrativa é a remuneração da administradora. É importante lembrar que após a contemplação ou 24 meses de parcelas pagas, prevalecendo o que ocorrer primeiro, o percentual necessário para a quitação do saldo devedor será diluído dentro do prazo restante da cota, respeitando o valor mínimo mensal de parcela estipulado pelo grupo.",
        },
        {
          label: "O que é a parcela linear? ",
          text: "É a parcela correspondente a 100% da categoria dividida pelo prazo da cota. A composição da parcela do consórcio é: fundo comum + taxa administrativa + fundo de reserva. O fundo comum é o valor que o cliente paga pelo crédito contratado, que é utilizado para contemplar os consorciados do grupo. Já a taxa administrativa é a remuneração da administradora.",
        },
        {
          label: "O que é a parcela integral? ",
          text: "É a parcela paga em 100% da categoria. A composição da parcela do consórcio é: fundo comum + taxa administrativa + fundo de reserva. O fundo comum é o valor que o cliente paga pelo crédito contratado, que é utilizado para contemplar os consorciados do grupo. Já a taxa administrativa é a remuneração da administradora.",
        },
        {
          label: "Como é efetuado o pagamento das parcelas? ",
          text: "O pagamento é feito através do boleto, que é enviado mensalmente por e-mail e pelos Correios. O boleto também fica disponível na Área do Cliente no site e app da administradora. Além disso, é possível cadastrar o débito automático nos canais disponibilizados acima, junto aos bancos Bradesco, Banco do Brasil, Caixa Econômica Federal, Sicoob e Sicredi.",
        },
        {
          label: "Ao desistir do consórcio, recebo o que paguei de volta? ",
          text: "Sim. Em caso de cancelamento, a devolução do dinheiro investido ocorre conforme a Lei 11.795/2008 e previsão contratual, através de sorteios mensais pela extração da Loteria Federal, com prazo até o encerramento do grupo.",
        },
        {
          label:
            "É possível participar de todas as modalidades de lance em um único mês? ",
          text: "Não. Você, consorciado, pode participar de apenas uma das modalidades. Cada nova oferta de lance substitui a anterior.",
        },
        {
          label: "É possível alienar um imóvel para processos do consórcio? ",
          text: "Sim. A administradora aceita imóvel em operações maiores. No entanto, o bem que está sendo adquirido também deve ficar alienado. É importante ressaltar que, se o imóvel já estiver alienado para a Ademicon, não será possível fazer a confissão da dívida e incluir uma nova alienação do saldo devedor, pois são créditos liberados para categorias diferentes de consórcio. A garantia inicial sempre recai sobre o valor do bem de aquisição, que pode ser substituído por imóvel ou por outro bem de maior valor.",
        },
        {
          label:
            "Quando solicitada a garantia adicional, o bem principal é alienado? ",
          text: "Sim, os dois bens são alienados.",
        },
        {
          label: "Um veículo usado pode ser utilizado como garantia? ",
          text: `Sim. O que pode ser utilizado como garantia:
          • Veículo Automotor;
          • Aeronave;
          • Embarcação;
          • Máquinas;
          • Equipamentos.
          `,
        },
        {
          label:
            "Como posso fazer a solicitação da avaliação por concessionária se estiver comprando o veículo de revenda/ particular? ",
          text: "É preciso ir até uma concessionária da marca, informar que está adquirindo um veículo por consórcio e solicitar a elaboração de um laudo de avaliação. É comum as concessionárias fornecerem esse documento. Importante: não pode ser laudo de lojista.",
        },
        {
          label: "É possível comprar bicicletas com o consórcio? ",
          text: "Não. Apenas veículos automotores, embarcações, máquinas agrícolas e semelhantes.",
        },
        {
          label: "É possível comprar motocicleta com o consórcio? ",
          text: "Sim! Você pode comprar uma moto nova ou usada com até 5 anos de fabricação, mas vale lembrar que o valor da moto precisa ser compatível com o crédito adquirido, além de garantir o saldo devedor.",
        },
        {
          label: "Posso utilizar o consórcio para a compra de placas solares? ",
          text: "Sim, desde que apresente uma garantia suplementar conforme exemplos citados anteriormente.",
        },
        {
          label:
            "Para a compra de lancha ou jet-ski novos, é necessária a apresentação da Nota Fiscal? ",
          text: "Sim! Além da Nota Fiscal, é feito o registro na capitania dos portos e um contrato de alienação fiduciária registrado no cartório de títulos e documentos.",
        },
        {
          label:
            "É possível realizar a compra de motor de popa com a carta de crédito do consórcio? ",
          text: "Sim, é possível! Porém, é preciso alienar o barco inteiro ou colocar outro bem como garantia para a compra do motor.",
        },
        {
          label: "Quando é feita a liberação do crédito? ",
          text: "O crédito é liberado na efetivação da alienação, nos casos em que é possível incluir o GRAVAME. Nos demais casos, será necessário registrar a alienação em cartórios de títulos e documentos, e o pagamento é feito após o envio do contrato registrado.",
        },
        {
          label: "O que é um GRAVAME?",
          text: "É a alienação do veículo, feita no sistema do Detran, que impede que ele seja transferido para outro proprietário enquanto você, consorciado, ainda possua saldo devedor junto à administradora.",
        },
        {
          label:
            "Ocorre alguma correção caso o crédito não seja utilizado imediatamente após a contemplação?",
          text: "Sim. O crédito fica aplicado em títulos públicos com correção diária. Antes da contemplação, a correção é anual pelo INPC (Índice Nacional de Preços ao Consumidor), conforme mês definido em contrato.",
        },
        {
          label:
            "O crédito do consórcio pode ser utilizado para quitação de financiamento?",
          text: "Sim, para quitação de financiamento próprio. Porém, você precisa deixar outro bem alienado temporariamente até a baixa do financiamento e a nova alienação para a administradora. Também é importante lembrar que a alienação de usados fica de acordo com o critério já informado anteriormente. Portanto, mesmo que o financiamento tenha sido de um bem 0km, ele não será alienável caso já tenha ultrapassado o prazo de anos de fabricação.",
        },
        {
          label: "É necessário ter seguro na cota?",
          text: "O seguro de vida em grupo prestamista é obrigatório apenas após a contemplação.",
        },
        {
          label:
            "Qual é o percentual do seguro prestamista após a contemplação?",
          text: "É o percentual de 0,0374% sobre o saldo devedor.",
        },
        {
          label: "O que o seguro prestamista cobre?",
          text: "Cobre morte natural e acidental, além de invalidez permanente total por acidente. O Capital Segurado Individual é equivalente ao valor do bem + taxa de administração + fundo de reserva, limitado ao valor máximo estipulado pela seguradora.",
        },
        {
          label:
            "Se eu pagar parcelas antecipadas, na ordem inversa, posso usar para lance?",
          text: "Sim. Parcelas antecipadas na ordem inversa podem compor o valor do lance",
        },
        {
          label:
            "É possível comprar mais de um veículo com o mesmo valor de crédito?",
          text: "Sim, é possível.",
        },
        {
          label:
            "Posso utilizar duas cartas de crédito para a compra do mesmo veículo?",
          text: "Sim, desde que a garantia cubra o saldo devedor das cotas e que seja autorizado pela administradora.",
        },
      ],
    },
  },
];