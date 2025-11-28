"use client";
import Image from "next/image";
import Link from "next/link";
import { Button, Carousel, CarouselProps, Divider, Radio } from "antd";
import { useState } from "react";

import Background from "@/../public/plans/background.png";

import styles from "./plans.module.scss";
import { OfferSegmentEnum, OfferTypeEnum } from "../../enums/offer-enum";

const { Button: RadioButton, Group: RadioGroup } = Radio;

interface Plan {
  value: number;
  installment: number;
  key: OfferSegmentEnum;
}

type PlansProps = {
  title?: string;
  subtitle?: string;
};

export function Plans({ title, subtitle }: PlansProps) {
  const [plans, setPlans] = useState(OfferSegmentEnum.VEHICLE_SEGMENT);

  const carouselSettings: CarouselProps = {
    infinite: false,
    arrows: true,
    dots: true,
    slidesToShow: 4,
    centerMode: false,
    responsive: [
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        },
      },
      {
        breakpoint: 800,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 1400,
        settings: {
          slidesToShow: 4,
        },
      },
    ],
  };

  const items: Plan[] = [
    {
      value: 15,
      installment: 389.76,
      key: OfferSegmentEnum.MOTORCYCLE_SEGMENT,
    },
    {
      value: 18,
      installment: 389.76,
      key: OfferSegmentEnum.MOTORCYCLE_SEGMENT,
    },
    {
      value: 21,
      installment: 445.44,
      key: OfferSegmentEnum.MOTORCYCLE_SEGMENT,
    },
    {
      value: 27,
      installment: 501.12,
      key: OfferSegmentEnum.MOTORCYCLE_SEGMENT,
    },
    {
      value: 30,
      installment: 640.26,
      key: OfferSegmentEnum.MOTORCYCLE_SEGMENT,
    },
    {
      value: 40,
      installment: 306.24,
      key: OfferSegmentEnum.VEHICLE_SEGMENT,
    },
    {
      value: 60,
      installment: 389.76,
      key: OfferSegmentEnum.VEHICLE_SEGMENT,
    },
    {
      value: 80,
      installment: 445.44,
      key: OfferSegmentEnum.VEHICLE_SEGMENT,
    },
    {
      value: 100,
      installment: 501.12,
      key: OfferSegmentEnum.VEHICLE_SEGMENT,
    },
    {
      value: 120,
      installment: 640.26,
      key: OfferSegmentEnum.VEHICLE_SEGMENT,
    },

    {
      value: 15,
      installment: 306.24,
      key: OfferSegmentEnum.SERVICE_SEGMENT,
    },
    {
      value: 20,
      installment: 389.76,
      key: OfferSegmentEnum.SERVICE_SEGMENT,
    },
    {
      value: 25,
      installment: 445.44,
      key: OfferSegmentEnum.SERVICE_SEGMENT,
    },
    {
      value: 30,
      installment: 501.12,
      key: OfferSegmentEnum.SERVICE_SEGMENT,
    },
    {
      value: 40,
      installment: 640.26,
      key: OfferSegmentEnum.SERVICE_SEGMENT,
    },
  ];

  return (
    <section id="plans" className={`${styles.container}`}>
      <h1 className={styles.plansTitle}>{title}</h1>
      <p className={styles.plansSubtitle}>
        {subtitle}
      </p>

      <RadioGroup
        defaultValue={OfferSegmentEnum.VEHICLE_SEGMENT}
        buttonStyle="solid"
        className={styles.tabList}
      >
        <RadioButton
          onChange={() => setPlans(OfferSegmentEnum.VEHICLE_SEGMENT)}
          className={styles.tabItem}
          value={OfferSegmentEnum.VEHICLE_SEGMENT}
        >
          Veículos
        </RadioButton>
        <RadioButton
          onChange={() => setPlans(OfferSegmentEnum.MOTORCYCLE_SEGMENT)}
          className={styles.tabItem}
          value={OfferSegmentEnum.MOTORCYCLE_SEGMENT}
        >
          Motos
        </RadioButton>
        <RadioButton
          onChange={() => setPlans(OfferSegmentEnum.SERVICE_SEGMENT)}
          className={styles.tabItem}
          value={OfferSegmentEnum.SERVICE_SEGMENT}
        >
          Serviços
        </RadioButton>
      </RadioGroup>
      <div className={styles.background} />
      <Carousel
        className={`container ${styles.benefits}`}
        {...carouselSettings}
      >
        {items
          .filter((item) => plans === item.key)
          .map(({ value, key: segment, installment }) => {
            const [absoluteValueString] = value
              ? value?.toFixed(2).toString().split(".")
              : [];
            const absoluteValue = Number(absoluteValueString);

            const [absoluteInstallmentString] = installment
              ? installment?.toFixed(2).toString().split(".")
              : [];
            const absoluteInstallment = Number(absoluteInstallmentString);

            return (
              <div key={value} className={styles.item}>
                <span className={styles.label}>Crédito de</span>
                <div className={styles.priceContainer}>
                  <div className={styles.price}>
                    <small className={styles.currency}>R$</small>{" "}
                    <span className={styles.amount}>
                      {!isNaN(absoluteValue)
                        ? `${Intl.NumberFormat("pt-BR").format(absoluteValue)}`
                        : ""}
                    </span>{" "}
                    <small className={styles.suffix}>mil</small>
                  </div>
                  {/*<Divider className={styles.divider} />*/}
                  {/*<span className={styles.label}>Parcelas a partir de</span>*/}
                  {/*<div className={styles.price}>*/}
                  {/*  {!isNaN(installment) && (*/}
                  {/*    <>*/}
                  {/*      <small className={styles.currency}>R$</small>{" "}*/}
                  {/*      <span className={styles.amount}>*/}
                  {/*        {Math.floor(installment)*/}
                  {/*          .toFixed(0)*/}
                  {/*          .toString()*/}
                  {/*          .replace(/\B(?=(\d{3})+(?!\d))/g, ".")}*/}
                  {/*      </span>*/}
                  {/*      <span className={styles.installmentDecimal}>*/}
                  {/*        ,{" "}*/}
                  {/*        {installment.toFixed(2).split(",")[1] ||*/}
                  {/*          installment.toFixed(2).split(".")[1]}*/}
                  {/*        **/}
                  {/*      </span>*/}
                  {/*    </>*/}
                  {/*  )}*/}
                  {/*</div>*/}
                  <Button href='#' className={styles.linkButton}>Simule agora!</Button>
                </div>
              </div>
            );
          })}
      </Carousel>
    </section>
  );
}
