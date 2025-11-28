"use client";

import { Button, Carousel, CarouselProps, Divider } from "antd";

import { MONTHS } from "../results/constants";

import styles from "./assembly.module.scss";
import { useAssembly } from "@/components/assembly/useAssembly";
import Image from "next/image";
import { useEffect, useState } from 'react';

export function AssemblyList() {
  const { assemblies } = useAssembly();
  const [ratinhoHover, setRatinhoHover] = useState(false);

  useEffect(() => {
      if (ratinhoHover) {
        const timer = setTimeout(() => {
          setRatinhoHover(false);
        }, 10000);
  
        return () => clearTimeout(timer);
      }
    }, [ratinhoHover]);

  const formatedGroups = (groups: any) => {
    const cleanedGroups = groups.replace(/\b0+/g, "");
    const parseGroups = JSON.parse(cleanedGroups);


    parseGroups.sort((a: number, b: number) => a - b);

    const result = [];

    let start = parseGroups[0];
    let end = parseGroups[0];

    for (let i = 1; i <= parseGroups.length; i++) {
      if (parseGroups[i] === end + 1) {
        end = parseGroups[i];
      } else {
        if (end - start >= 3) {
          result.push(`${start} ao ${end}`); // caso tenha mais de 3 grupos seguidos ele coloca o range
        } else {
          for (let j = start; j <= end; j++) {
            result.push(j.toString()); // caso tenha menos de 3 grupos seguidos ele coloca os grupos separados
          }
        }
        start = parseGroups[i];
        end = parseGroups[i];
      }
    }
    return result;
  };

  const carouselSettings: CarouselProps = {
    centerMode: false,
    infinite: true,
    arrows: true,
    dots: false,
    centerPadding: "100px",
    slidesToShow: 3,
    responsive: [
      {
        breakpoint: 900,
        settings: {
          slidesToShow: 1,
          centerMode: false,
        },
      },
    ],
    style: { padding: "0 30px" },
  };

  return (
    <div id="assembly" className={styles.content}>
      <section className={`container ${styles.container}`}>
        <header className={styles.header}>
          <Image
            src="/logo-consorcio-white.png"
            alt="Logo Rovema Bank"
            width={230}
            height={36}
            className={styles.logo}
          />
          <h2 className={styles.title}>
            PRÓXIMAS <br className={styles.break} /> ASSEMBLEIAS
          </h2>
          <p className={styles.description}>
            Fique de olho no calendário de Assembleias para não perder os
            sorteios. Confira as datas previstas para cada grupo e planeje a
            melhor estratégia de lances para tentar antecipar a sua
            contemplação!
          </p>
        </header>

        <Carousel {...carouselSettings} className={styles.carousel}>
          {assemblies?.map?.((item: any, idx: number) => {
            const date = new Date(item?.dt_assembleia + "T12:00:00");
            const day = date.getDate();
            const month = date.getMonth();
            const year = date.getFullYear();

            return (
              <li key={idx} className={styles.item}>
                <div className={styles.containerCards}>
                  <div className={styles.contentData}>
                    <div className={styles.data}>
                      <b>{day}</b>
                      <br />
                      {MONTHS[month]}
                    </div>
                  </div>
                  <div className={styles.contentInfo}>
                    <strong className={styles.step}>ETAPA 1: </strong>
                    <br />
                    {item?.hr_assembleia}
                    <Divider className={styles.divider} />
                    <p>
                      <b className={styles.group}>GRUPOS:</b> <br />
                      {item?.grupos
                        ? formatedGroups(item?.grupos).join(", ")
                        : "Falha ao carregar os grupos"}
                    </p>
                    <Button className={styles.linkButton}>
                      Acessar agenda
                    </Button>
                  </div>
                </div>
              </li>
            );
          })}
        </Carousel>
        <div className={styles.carouselMobile}>
          {assemblies?.map?.((item: any, idx: number) => {
            const date = new Date(item?.dt_assembleia + "T12:00:00");
            const day = date.getDate();
            const month = date.getMonth();
            const year = date.getFullYear();

            return (
              <li key={idx} className={styles.item}>
                <div className={styles.containerCards}>
                  <div className={styles.contentData}>
                    <div className={styles.data}>
                      <b>{day}</b>
                      <br />
                      {MONTHS[month]}
                    </div>
                  </div>
                  <div className={styles.contentInfo}>
                    <strong className={styles.step}>ETAPA 1: </strong>
                    <br />
                    {item?.hr_assembleia}
                    <Divider className={styles.divider} />
                    <p>
                      <b className={styles.group}>GRUPOS:</b> <br />
                      {item?.grupos
                        ? formatedGroups(item?.grupos).join(", ")
                        : "Falha ao carregar os grupos"}
                    </p>
                    <Button className={styles.linkButton}>
                      Acessar agenda
                    </Button>
                  </div>
                </div>
              </li>
            );
          })}
        </div>
        <Image
          alt="Ratinho"
          src={
            ratinhoHover
              ? "/images/ratinho-apresentação.png"
              : "/images/ratinho-apresentando.png"
          }
          width={570}
          height={570}
          className={styles.ratinho}
          onMouseEnter={() => setRatinhoHover(true)}
        />
      </section>
    </div>
  );
}
