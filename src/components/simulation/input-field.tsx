"use client";
import { InputHTMLAttributes, forwardRef } from "react";
import { get } from "react-hook-form";
import type { FieldError, FieldErrors } from "react-hook-form";
import ReactInputMask from "react-input-mask";

import { FormFields } from "./form";
import styles from "./simulation.module.scss";

type InputFieldProps = {
  errors: FieldErrors<FormFields>;
  mask?: string;
} & InputHTMLAttributes<HTMLInputElement>;

export const InputField = forwardRef<
  ReactInputMask & HTMLInputElement,
  InputFieldProps
>(({ errors, mask, children, ...rest }, ref) => {
  const error = get(errors, rest.name) as FieldError | undefined;

  return (
    <div className={styles.inputField}>
      {mask ? (
        <ReactInputMask
          className={styles.input}
          ref={ref}
          mask={mask ?? "*"}
          {...rest} // `children` não será passado aqui
        />
      ) : (
        <input className={styles.input} ref={ref} {...rest} />
      )}
      {error && <span className={styles.error}>{error.message}</span>}
    </div>
  );
});

InputField.displayName = "InputField";
