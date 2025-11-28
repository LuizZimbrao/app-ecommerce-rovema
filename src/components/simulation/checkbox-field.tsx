'use client';
import { InputHTMLAttributes, ReactNode, forwardRef } from 'react';

import { get } from 'react-hook-form';
import type { FieldError, FieldErrors } from 'react-hook-form';

import { FormFields } from './form';

import styles from './simulation.module.scss';

type CheckboxFieldProps = {
  children?: ReactNode;
  errors: FieldErrors<FormFields>;
} & InputHTMLAttributes<HTMLInputElement>;

export const CheckboxField = forwardRef<HTMLInputElement, CheckboxFieldProps>(
  ({ children, ...props }, ref) => {
    const error = get(props.errors, props.name) as FieldError | undefined;

    return (
      <div className={styles.inputField}>
        <div className={styles.checkbox}>
          <input className={styles.input} {...props} ref={ref} />
          {children}
        </div>
        {error && <span className={styles.error}>{error.message}</span>}
      </div>
    );
  }
);

CheckboxField.displayName = 'CheckboxField';
