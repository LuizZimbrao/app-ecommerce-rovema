"use client";
import React, { useEffect, useState } from "react";
import { Button } from "antd";
import { Card } from "./card";
import styles from "./simulation.module.scss";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  getResultSimulation,
  SimulationResponse,
} from "../../lib/simulationApi";

type SimulationResultsProps = {
  title?: string;
  subtitle?: string;
  description?: string;
};

export function SimulationResults({
  title,
  subtitle,
  description,
}: SimulationResultsProps) {
  const [simulationData, setSimulationData] =
    useState<SimulationResponse | null>(null);
  const [ratinhoHover, setRatinhoHover] = useState(false);
  const searchParams = useSearchParams();
  const simulationId = searchParams.get("id");

  const simulation = async (id: string) => {
    const resp = await getResultSimulation(id);
    console.log("API >>>>>>", resp);
    setSimulationData(resp);
  };

  useEffect(() => {
    if (!simulationId) return;

    simulation(simulationId);
  }, [simulationId]);

  console.log("Simulação:", simulationData);

  useEffect(() => {
    if (ratinhoHover) {
      const timer = setTimeout(() => {
        setRatinhoHover(false);
      }, 10000);

      return () => clearTimeout(timer);
    }
  }, [ratinhoHover]);
  return (
    <div className={`container ${styles.container}`}>
      <div className={styles.contentDecoration}>
        <Image
          src="/decoration/p-white.png"
          alt=""
          width={358}
          height={416}
          className={styles.p1}
        />
        <Image
          src="/decoration/o-white.png"
          alt=""
          width={403}
          height={392}
          className={styles.o}
        />
        <Image
          src="/decoration/p-white.png"
          alt=""
          width={358}
          height={416}
          className={styles.p2}
        />
      </div>
      <div className={styles.content}>
        <div className={styles.banner}>
          <h1>{title}</h1>
          <b>{subtitle}</b>
          <p>{description}</p>
          {simulationData?.data && <Card data={simulationData.data} />}
        </div>
      </div>
      {/* <div className={styles.containerDownload}>
        <div className={styles.contentDownload}>
          <Image
            alt="Ratinho"
            src={
              ratinhoHover
                ? "/images/ratinho-apresentação.png"
                : "/images/ratinho-apresentando.png"
            }
            width={340}
            height={340}
            className={styles.ratinho}
            onMouseEnter={() => setRatinhoHover(true)}
          />
          <div className={styles.contentText}>
            <span className={styles.titleDownload}>
              Baixe sua simulação e <br />
              <b>Siga com seu plano!</b>
            </span>
            <p className={styles.descriptionDownload}>
              Salve as opções de parcelamento e consulte quando quiser. Seu
              sonho está cada vez mais perto!
            </p>
            <div className={styles.contentButton}>
              <Image
                src="/logo-white.svg"
                alt="Logo Rovema Bank"
                width={126}
                height={37}
                className={styles.logoRovemaBank}
              />
              <Button className={styles.buttonDownload}>
                Baixar simulação
              </Button>
            </div>
          </div>

          <Image
            src="/logo-white.svg"
            alt="Logo Rovema Bank"
            width={200}
            height={80}
            className={styles.logoRovemaBankMobile}
          />
        </div>
      </div> */}
    </div>
  );
}
