'use client';

import React from 'react';
import type { IconType } from 'react-icons';
import styles from './steps-navigation.module.scss';

type StepsNavigationProps = {
  steps: {
    step: number;
    label: string;
    Icon: IconType;
  }[];
  currentStep: number;
  onStepChange?: (step: number) => void;
};

export function StepsNavigation({
  steps,
  currentStep,
  onStepChange = () => {},
}: StepsNavigationProps) {
  const isStepAccessible = (step: number) => {
    return step === currentStep - 1;
  };

  const handleStepChange = (step: number) => {
    if (isStepAccessible(step)) {
      onStepChange(step);
    }
  };

  return (
    <div className={styles.stepsNavigation}>
      {steps.map(({ step, label, Icon }) => (
        <div
          key={step}
          className={`${styles.step} ${
            currentStep === step ? styles.active : ''
          } ${!isStepAccessible(step) ? styles.disabled : ''} ${
            currentStep > step ? styles.completed : ''
          }`}
          onClick={() => handleStepChange(step)}
        >
          <div className={styles.stepItem}>
            <div className={styles.stepLabel}>
              <span className={styles.stepIcon}>
                {Icon && <Icon size={16} className={styles.stepIcon} />}
              </span>
              <span className={styles.stepDescription}>
                {step}. {label}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StepsNavigation;
