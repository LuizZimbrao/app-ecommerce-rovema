/* eslint-disable react-hooks/exhaustive-deps */
"use client";
import { useCallback, useEffect } from "react";
import type { FieldPath, UseFormReturn } from "react-hook-form";
import { Slider, Radio, RadioChangeEvent, Select } from "antd";
import { useSearchParams, useRouter } from "next/navigation";

import { FormFields } from "./form";
import { Skeleton } from "../skeleton";

import styles from "./simulation.module.scss";
import { OfferSegmentEnum, OfferTypeEnum } from "@/enums/offer-enum";
import { formatPrice } from "@/utils/formatPrice";

const { Button: RadioButton, Group: RadioGroup } = Radio;

export function SimulationOffersStep({
  register,
  setValue,
  getValues,
  watch,
  loading,
}: UseFormReturn<FormFields> & { loading?: boolean }) {
  const searchParams = useSearchParams();

  const typeFromQuery = searchParams.get("type") as OfferTypeEnum;
  const valueFromQuery = Number(searchParams.get("value"));
  const segmentFromQuery = searchParams.get("segment") as OfferSegmentEnum;

  const currentValueType = watch("data.consortium.credit.valueType");
  const currentCreditValue = watch("data.consortium.credit.value");
  const currentOfferMaxValue = watch("data.consortium.offer.max");

  useEffect(() => {
    if (loading) return;
    if (typeFromQuery) {
      setValue("data.consortium.credit.valueType", typeFromQuery);
    }
  }, [typeFromQuery]);

  useEffect(() => {
    if (loading) return;
    if (valueFromQuery && !isNaN(valueFromQuery))
      setValue("data.consortium.credit.value", valueFromQuery);
    if (segmentFromQuery) {
      setValue("data.consortium.segment", segmentFromQuery);
    }
  }, [loading, valueFromQuery, segmentFromQuery, setValue]);

  useEffect(() => {
    if (
      !loading &&
      currentValueType === "installment" &&
      currentCreditValue > currentOfferMaxValue
    ) {
      setValue(
        "data.consortium.credit.value",
        getValues("data.consortium.offer.min")
      );
    }
  }, [
    currentCreditValue,
    currentOfferMaxValue,
    currentValueType,
    getValues,
    loading,
    setValue,
  ]);

  const consortium = watch("data.consortium");

  const {
    credit: { value, valueType },
    offer: { min, max },
    segment,
  } = consortium;

  const { name: _nameSegment, ...segmentRegister } = register(
    "data.consortium.segment"
  );
  const { name: _nametype, ...typeRegister } = register(
    "data.consortium.credit.valueType"
  );

  const [absoluteValueString, decimalValue] = value
    ? value?.toFixed(2).toString().split(".")
    : [];

  const absoluteValue = Number(absoluteValueString);

  const onChangeOffer = useCallback(
    (name?: string) => async (event?: RadioChangeEvent) => {
      event?.stopPropagation();
      event?.preventDefault();

      const value = event?.target.value;

      if (name) {
        setValue(name as FieldPath<FormFields>, value);
      }
    },
    [setValue]
  );

  if (loading) {
    return (
      <>
        <Skeleton width="90%" height="56px" />
        <Skeleton width="70%" height="96px" />
        <Skeleton width="100%" height="96px" />
        <Skeleton width="100%" height="135px" />
      </>
    );
  }

  return (
    <>
      <p className={styles.stepTitle}>
        Conquiste com a gente. <br className={styles.stepsTextBreak} />
        <b>Simule agora!</b>
      </p>
      <span className={styles.stepSpan}>Qual sua próxima conquista?</span>
      <Select
        {...segmentRegister}
        value={segment}
        className={styles.customSelect}
        onChange={(value) => {
          setValue("data.consortium.segment", value);
        }}
        options={[
          { value: OfferSegmentEnum.VEHICLE_SEGMENT, label: "Veículos" },
          { value: OfferSegmentEnum.MOTORCYCLE_SEGMENT, label: "Motos" },
          { value: OfferSegmentEnum.SERVICE_SEGMENT, label: "Serviços" },
        ]}
        style={{marginBottom: 32}}
      />

      <span className={styles.stepSpan}>Simular o plano por</span>
      <RadioGroup
        {...typeRegister}
        onChange={(event) => {
          onChangeOffer("data.consortium.credit.valueType")(event);
        }}
        defaultValue={valueType}
        buttonStyle="solid"
        className={styles.tabList}
      >
        <RadioButton className={styles.tabItem} value="installment">
          Parcela
        </RadioButton>
        <RadioButton className={styles.tabItem} value="amount">
          Crédito
        </RadioButton>
      </RadioGroup>
      {value && min !== undefined && max !== undefined ? (
        <>
          <h2 className={styles.price}>
            <small>R$</small>
            {!isNaN(absoluteValue)
              ? ` ${Intl.NumberFormat("pt-BR").format(absoluteValue)}`
              : ""}
            <small>,{decimalValue}</small>
          </h2>
          <Slider
            className={styles.slider}
            value={value}
            onChange={(value) =>
              setValue("data.consortium.credit.value", value)
            }
            marks={{
              [`${min}`]: `${formatPrice(min)}`,
              [`${max}`]: `${formatPrice(max)}`,
            }}
            min={min}
            max={max}
            tooltip={{ formatter: (value) => value && formatPrice(value) }}
          />
        </>
      ) : (
        <strong className={styles["no-service"]}>Serviço indisponível</strong>
      )}
    </>
  );
}
