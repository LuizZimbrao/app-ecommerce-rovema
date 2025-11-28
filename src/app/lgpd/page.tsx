import styles from "../page.module.scss";

export default function LGPD() {
  return (
    <main className={styles.main}>
      <div className={`container ${styles.lgpd}`}>
        <p>
          A Ademicon está preocupada com a segurança e privacidade dos dados de
          seus clientes apresenta a sua política de privacidade para uso do site
          e app, conforme regras abaixo descritas:
        </p>

        <h3>DA COLETA DE INFORMAÇÕES</h3>
        <p>
          A Ademicon via de regra não solicita que o cliente forneça informações
          pessoais para visitar seu site, mas ocorre esta necessidade para
          participação de algumas atividades, tais como baixar e utilizar o app,
          consultar grupo/quota de consórcios em andamento, consulta de recursos
          não procurados, simulações de plano de consórcio, cadastro de
          currículo, contato com a administradora e reclamações junto a
          ouvidoria. Caso o cliente não se sinta seguro em inserir as
          informações solicitadas ele poderá fazer contato pessoalmente, por
          telefone, e-mail ou correspondência, exceto para o cadastramento de
          currículo.
        </p>

        <h3>DA COLETA DE INFORMAÇÕES POR MEIO DE COOKIES</h3>
        <p>
          A Ademicon utiliza cookies para coleta de informações. Os cookies são
          arquivos criados pelo site ou app quando você o visita ou utiliza,
          referido arquivo é gerado com informações sobre sua navegação.
        </p>
        <p>
          Como diversas outras empresas que atuam na web, em algum momento, o
          site ou o app da Ademicon, poderá utilizar a tecnologia de cookies
          para obter informações mercadológicas de segmentação de audiência ou
          personalizar o site de acordo com o perfil do cliente. Esta ferramenta
          não é capaz de obter nenhuma informação pessoal do navegante ou
          informações contidas no computador no qual foi instalado.
        </p>

        <h3>DA SEGURANÇA</h3>
        <p>
          A Ademicon utiliza padrões de segurança para proteger as informações
          dos clientes. Entretanto, na internet a segurança não depende somente
          da Ademicon, motivo pelo qual o cliente deve fechar o navegador após a
          utilização, bem como manter programa de antivírus atualizado.
        </p>

        <h3>ORIENTAÇÃO DA POLÍTICA DE PRIVACIDADE E SUAS ATUALIZAÇÕES</h3>
        <p>
          Os termos desta política orientam o uso de quaisquer informações
          recolhidas pelo site e app, sendo que a Ademicon se reserva no direito
          de mudar a presente política a qualquer momento, razão pela qual
          orientamos os clientes a acessar essa política sempre que for
          necessário, pois elas entram em vigência na data de sua postagem.
        </p>
      </div>
    </main>
  );
}
