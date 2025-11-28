import Image from "next/image";

import { Flex } from "antd";

import styles from "./footer.module.scss";
import Link from "next/link";

export type PartnerProps = {
  link: {
    label: string;
    href: string;
  };
  name: string;
  image: string;
};

export function FooterPartners({ partners }: { partners: PartnerProps[] }) {
  return (
    <div className={styles.footerPartners}>
      <div className={styles.contentFooter}>
        <div className={styles.members}>
          {partners.map((partner) => (
            <Flex
              component="li"
              vertical
              align="start"
              //gap="middle"
              key={partner.name}
              className={styles.partner}
            >
              <Image
                  className={styles.partnerImage}
                src={partner.image}
                alt={`Imagem ${partner.name}`}
                loading="lazy"
                width={partner.name === "ABAC" ? 107 : 250}
                height={partner.name === "ABAC" ? 40 : 50}
              />
              {partner.link?.href && partner.link?.label && (
                <Link href={partner.link.href} className={styles.link}>
                  {partner.link.label}
                </Link>
              )}
            </Flex>
          ))}
        </div>
        <div className={styles.footerAddress}>
          <p>
            Av. Sete de Setembro, 5870 – Batel, Curitiba-PR | CEP: 80240-001
          </p>
          <Link
            href="https://www.google.com.br/maps/place/Av.+Sete+de+Setembro,+5870+-+Batel,+Curitiba+-+PR,+80240-000/@-25.4478302,-49.2968242,17z/data=!3m1!4b1!4m6!3m5!1s0x94dce38ffe0f7d09:0x58a5360ff186cc6f!8m2!3d-25.4478351!4d-49.2942493!16s%2Fg%2F11bw44h598?hl=pt-BR&entry=ttu&g_ep=EgoyMDI1MDUxMy4xIKXMDSoASAFQAw%3D%3D"
            target='_blank'
            className={styles.linkMaps}
          >
            Ver no Google Maps {">"}
          </Link>
        </div>
      </div>
    </div>
  );
}
