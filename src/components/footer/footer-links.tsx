import Link from "next/link";

import { Flex } from "antd";

import styles from "./footer.module.scss";

export function FooterLinks() {
  return (
    <div className={styles.footerLinks}>
      <Flex component="ul" gap="small" vertical>
        <div className={styles.title}>
          <p>Atendimento</p>
        </div>
        <div className={styles.link}>(41) 3310-8049</div>
        {/* <div>
          <p>E-mail</p>
        </div> */}
        <div className={styles.link}>
          <Link href="mailto:atendimento@rovemabank.com.br">
            atendimento@rovemabank.com.br
          </Link>
        </div>
        <div className={styles.link}>
          <Link href="https://ademicon.com.br/ouvidoria/?__hstc=126969490.bc14bee93c6440a8a5fda14907c03d90.1747353752609.1747353752609.1747355765774.2&__hssc=126969490.3.1747355765774&__hsfp=1556678618">
            Ouvidoria
          </Link>
        </div>
      </Flex>

      <Flex component="ul" gap="small" vertical>
        <div className={styles.title}>
          <p>Informações</p>
        </div>
        <div className={styles.link}>
          <Link href="/perguntas-frequentes">Perguntas frequentes</Link>
        </div>
        <div className={styles.link}>
          <Link href="/lgpd">LGPD</Link>
        </div>
        <div className={styles.link}>
          <Link
            href="https://ademicon.com.br/wp-content/uploads/2022/08/Balanco-Ademicon-Diario-Oficial-12-2021.pdf"
            target="_blank"
          >
            Transparência
          </Link>
        </div>
      </Flex>
    </div>
  );
}
