import styles from "./footer.module.scss";

export function FooterTexts() {
  return (
    <section className={styles.footerTexts}>
      {/* <p className={styles.paragraph}>
        CNPJ: 84.911.098/0001-29 uma empresa prestadora de serviços, fiscalizada e autorizada pelo Banco Central do Brasil, através do Certificado de Autorização nº 92060028, com funções de comercializar cotas e gestora dos negócios do grupo de consórcio a quem representa ativa ou passivamente, em juízo e fora dele, na defesa dos direitos e interesses coletivamente considerados, e para a execução do presente Contrato, elaborado de conformidade com a Lei 11.795, de 08 de outubro de 2008, Circular 3432/09, editada pelo Banco Central do Brasil e o Código de Defesa do Consumidor.
      </p> */}
      <p className={styles.paragraph}>
        O Consórcio Rovema Bank é administrado pela ADEMICON ADMINISTRADORA DE
        CONSÓRCIOS S/A, CNPJ: 84.911.098/0001-29 uma empresa prestadora de
        serviços, fiscalizada e autorizada pelo Banco Central do Brasil, através
        do Certificado de Autorização n° 92060028, com funções de comercializar
        cotas e gestora dos negócios do grupo de consórcio a quem representa
        ativa ou passivamente, em juízo e fora dele, na defesa dos direitos e
        interesses coletivamente considerados, e para a execução do presente
        Contrato, elaborado de conformidade com a Lei 11.795 de 08 de outubro de
        2008, Circular 3432/09, editada pelo Banco Central do Brasil e o Código
        de Defesa do Consumidor. Usando o produto Ademimotors.
      </p>
      <br />
      <br />
      <b>
        A Ademicon não comercializa cotas com data certa para contemplação ou
        contempladas.
      </b>

      {/* <p className={styles.paragraph}>
        A Ademicon não comercializa cotas com data certa para contemplação ou contempladas.
      </p> */}
      {/* <p className={styles.paragraph}><b>Desenvolvido com <span className={styles.primary}>❤</span> por Tecnologia e Inovação - Ademicon</b></p> */}
    </section>
  );
}
