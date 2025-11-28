import { ReactNode, useState } from "react"

export function useMultiStepForm(steps: ReactNode[]) {
  const [stepIndex, setStepIndex] = useState(0)

  const next = () => {
    if (stepIndex >= steps.length - 1) {
      return setStepIndex(stepIndex)
    }

    return setStepIndex(stepIndex + 1)
  }

  const back = () => {
    if (stepIndex <= 0) {
      return setStepIndex(stepIndex)
    }

    return setStepIndex(stepIndex - 1)
  }

  const goTo = (index: number) => {
    if(stepIndex >= 0 && stepIndex <= steps.length - 1) { 
      setStepIndex(index)
    }
  }

  return {
    next,
    back,
    goTo,
    stepIndex,
    step: steps[stepIndex],
    isFirstStep: stepIndex === 0,
    isLastStep: stepIndex === steps.length - 1
  }
}