"use client";
import Link from "next/link";
import type { UseFormReturn } from "react-hook-form";

import type { FormFields } from "./form";
import { InputField } from "./input-field";
import { CheckboxField } from "./checkbox-field";

import styles from "./simulation.module.scss";
import { cpfIsValid, onlyDigits } from '../../utils/cpfValidator';

export function SimulationFormStep({
  register,
  formState: { errors },
}: UseFormReturn<FormFields>) {
  return (
    <>
      <h3 className={styles.formTitle}>
        Informe seus dados <br className={styles.textBreak} />
        <b>Veja seu sonho mais perto!</b>
      </h3>
      <div className={styles.form}>
        <label htmlFor="name" className={styles.label}>
          Nome:
        </label>
        <InputField
          className={styles.input}
          errors={errors}
          {...register("data.customer.name")}
          type="text"
          placeholder="Nome"
        />
        <label htmlFor="name" className={styles.label}>
          Email
        </label>
        <InputField
          className={styles.input}
          errors={errors}
          {...register("data.customer.email")}
          type="email"
          placeholder="E-mail"
        />
        <label htmlFor="name" className={styles.label}>
          Telefone
        </label>
        <InputField
          className={styles.input}
          errors={errors}
          {...register("data.customer.phone")}
          type="phone"
          placeholder="Telefone"
          mask="(99) 99999-9999"
        />
        <label htmlFor="name" className={styles.label}>
          CEP
        </label>
        <InputField
          className={styles.input}
          errors={errors}
          {...register("data.customer.zipCode")}
          type="text"
          placeholder="CEP"
          mask="99999-999"
        />
         <label htmlFor="name" className={styles.label}>
          CPF
        </label>
        <InputField
          id="cpf"
          className={styles.input}
          errors={errors}
          {...register("data.customer.document", {
            required: "CPF é obrigatório",
            setValueAs: (v: string) => onlyDigits(v ?? ""),
            validate: (v: string) => cpfIsValid(v) || "CPF inválido",
          })}
          type="text"
          placeholder="CPF"
          mask="999.999.999-99"
        />

        <CheckboxField
          className={styles.checkbox}
          errors={errors}
          {...register("data.customer.acceptsTerms")}
          type="checkbox"
          id="acceptsTerms"
        >
          <label htmlFor="acceptsTerms">
            Aceito os{" "}
            <Link href="/lgpd" target="_blank" className={styles.link}>
              Termos de Privacidade.
            </Link>
          </label>
        </CheckboxField>

        <CheckboxField
          className={styles.checkbox}
          errors={errors}
          {...register("data.customer.acceptsCommunications")}
          type="checkbox"
          id="acceptsCommunications"
        >
          <label htmlFor="acceptsCommunications">
            Sim, eu concordo em receber notificações.
          </label>
        </CheckboxField>
      </div>
    </>
  );
}
