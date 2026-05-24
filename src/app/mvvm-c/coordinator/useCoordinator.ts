import { useState, useCallback } from "react";
import { type Step, type Coordinator, STEPS } from "./types";

export function useCoordinator(
  isCurrentStepValid: boolean,
  currentStepIndex: number
): Coordinator & { setStep: (s: Step) => void } {
  const [currentStep, setCurrentStep] = useState<Step>("welcome");

  const idx = STEPS.indexOf(currentStep);

  const goNext = useCallback(() => {
    if (!isCurrentStepValid) return;
    const nextIdx = idx + 1;
    if (nextIdx < STEPS.length) setCurrentStep(STEPS[nextIdx]);
  }, [idx, isCurrentStepValid]);

  const goBack = useCallback(() => {
    const prevIdx = idx - 1;
    if (prevIdx >= 0) setCurrentStep(STEPS[prevIdx]);
  }, [idx]);

  const goToStep = useCallback((step: Step) => {
    setCurrentStep(step);
  }, []);

  return {
    currentStep,
    goToStep,
    goNext,
    goBack,
    canGoNext: isCurrentStepValid && idx < STEPS.length - 1,
    canGoBack: idx > 0 && currentStep !== "done",
    setStep: setCurrentStep,
  };
}
