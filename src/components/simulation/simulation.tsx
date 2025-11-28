"use client";
import Image from "next/image";
import {  useState, useCallback } from "react";
import { Button } from "antd";
import { DefaultValues, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { SimulationOffersStep } from "./simulation-offer-step";
import { SimulationFormStep } from "./simulation-form-step";
import { SimulationResult } from "./simulation-result";
import { type FormFields, schema } from "./form";
import { ChangeOfferFunction, useOffers } from "./useOffers";
import { SimulationResponse, simulation } from "@/lib/simulationApi";
import { OfferSegmentEnum, OfferTypeEnum } from "@/enums/offer-enum";
import { useMultiStepForm } from "@/hooks/useMultiStepForm";
import { getCookie } from "@/utils/getCookie";


import styles from "./simulation.module.scss";
import { ArrowDown } from "@/icons/arrow";
import { useRouter } from 'next/navigation';

export type SimulationProps = {
  defaultValues?: DefaultValues<FormFields>;

};

const stepsFields = [
  [
    "data.consortium.segment",
    "data.consortium.credit.valueType",
    "data.consortium.credit.value",
    "data.consortium.offer.min",
    "data.consortium.offer.max",
  ],
  [
    "data.customer.name",
    "data.customer.email",
    "data.customer.phone",
    "data.customer.zipCode",
    "data.customer.document",
    "data.customer.acceptsTerms",
    "data.customer.acceptsCommunications",
  ],
];

export function Simulation({ defaultValues }: SimulationProps) {
  const [result, setResult] = useState<SimulationResponse>();
  const router = useRouter();

  const form = useForm<FormFields>({
    resolver: zodResolver(schema),
    defaultValues,
    mode: "onBlur",
  });

  const {
    handleSubmit,
    trigger,
    watch,
    setValue,
    getValues,
    formState: { errors },
  } = form;

  const consortium = watch("data.consortium");

  const {
    credit: { valueType },
    segment,
  } = consortium;

  const changeOffer = useCallback<ChangeOfferFunction>(
    (props) => {
      if (props.value) setValue("data.consortium.credit.value", props.value);
      if (props.min) setValue("data.consortium.offer.min", props.min);
      if (props.max) setValue("data.consortium.offer.max", props.max);

      const hutk = getCookie();

      if (hutk) setValue("metadata.cookies.hutk", hutk);
    },
    [setValue]
  );

  const { loading } = useOffers(
    segment as OfferSegmentEnum,
    valueType as OfferTypeEnum,
    changeOffer
  );

  const { step, goTo, next, isFirstStep, isLastStep, stepIndex } =
    useMultiStepForm([
      <SimulationOffersStep key="offers" loading={loading} {...form} />,
      <SimulationFormStep key="form" {...form} />,
      <SimulationResult key="result" response={result} />,
    ]);

    const onSubmit = async (data: FormFields) => {
      const payload = {
        ...data,
        data: {
          ...data.data,
          customer: {
            ...data.data.customer,
            documentType: "CPF",
          },
        },
      };
  
      const jsonData = JSON.stringify(payload);
      document.cookie = `formData=${encodeURIComponent(jsonData)}; path=/;`;
      router.push('/thankyou');
    };

  type FieldName = keyof FormFields;

  return (
    <div id="simulator" className={styles.container}>

      <div className={styles.bannerWrapper}>
        <div className={styles.bannerContent}>
          <div className={styles.bannerText}>

          <h1 className={styles.bannerTitle}>
          Conectando seu <br/> planejamento a  <br /> <strong>novas conquistas!</strong>
          </h1>
          <p className={styles.bannerSubtitle}>
          No <b>Consórcio Rovema Bank,</b>  você realiza o seu você realiza o seu <br/> sonho com economia e planejamento. 
          </p>
            <div className={styles.contentBenefits}>
              <div className={styles.benefits}>
                <Image
                    src="/icons/interest.svg"
                    alt="Sem Juros"
                    width={40}
                    height={40}
                />

                <p>
                  <b>Sem</b> <br />
                  Juros
                </p>
              </div>
              <div className={styles.benefits}>
                <Image
                    src="/icons/input-icon.svg"
                    alt="Sem Entrada"
                    width={40}
                    height={40}
                />
                <p>
                  <b>Sem</b> <br />
                  Entrada
                </p>
              </div>
              <div className={styles.benefits}>
                <Image
                    src="/icons/fees.svg"
                    alt="Menores Taxas"
                    width={40}
                    height={40}
                />
                <p >
                  <b>Menores</b> <br />
                  Taxas
                </p>
              </div>
            </div>
          </div>
          <form onSubmit={handleSubmit(onSubmit)} className={styles.simulation}>
            <div className={styles.simulationContent}>
              {step}

              <div className={styles.actions}>
                {!isFirstStep && (
                  <Button block onClick={() => goTo(0)}>
                    Voltar
                  </Button>
                )}
                {!isLastStep && (
                  <Button
                    type="primary"
                    className={styles.buttonSimulate}
                    block
                    htmlType="button"
                    onClick={async () => {
                      const isValid = await trigger(
                        stepsFields[stepIndex] as FieldName[],
                        { shouldFocus: true }
                      );

                      if (!isValid) return;

                      if (stepIndex === 1) {
                        await handleSubmit(onSubmit)();

                        return;
                      }

                      next();
                    }}
                  >
                    {isFirstStep ? "Simular Consórcio" : "Ver Resultado"}
                  </Button>
                )}
              </div>
            </div>
          </form>
        </div>
        <div className={styles.arrowDown}>
          <ArrowDown color="#FFF"/>
        </div>
      </div>

    </div>
  );
}
