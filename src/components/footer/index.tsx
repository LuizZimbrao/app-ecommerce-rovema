"use client";
import Image from "next/image";

import { FooterLinks } from "./footer-links";
import { FooterTexts } from "./footer-texts";
import { FooterSocial } from "./footer-social";
import { FooterPartners } from "./footer-partners";

import { Credibility } from "../credibility";
import type { PartnerProps } from "./footer-partners";
import type { SocialProps } from "./footer-social";

import styles from "./footer.module.scss";

type FooterProps = {
  social: SocialProps[];
  partners: PartnerProps[];
  overlap?: boolean;
};

export function Footer({ social, partners, overlap }: FooterProps) {
  return (
    <div className={`${styles.mainContainer} ${overlap && styles.overlap}`}>
      <footer className={`container ${styles.container}`}>
        <section className={styles.footerContent}>
          <article className={styles.footerLogos}>
            <Image
              width={306}
              height={49}
              src="/logo-consorcio.png"
              alt="Logo Rovema Bank"
              loading="lazy"
            />
            <p>
              Consórcio sem juros e sem entrada. Conquiste seu carro, moto,
              viagem e muito mais com o PopCon!
            </p>
            <FooterSocial social={social} />
          </article>

          <article className={styles.footerLinksContainer}>
            <FooterLinks />
          </article>
        </section>
        <FooterPartners partners={partners} />
        <FooterTexts />
      </footer>
    </div>
  );
}
