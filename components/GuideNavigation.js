"use client";

import useMainStore from "@/store/useMainStore";
import guideData from "@/guide-data.json";

const GuideNavigation = () => {
  const { nextStep, previousStep, currentStep } = useMainStore();
  const { steps } = guideData;
  const totalSteps = steps.length;
  const isLastStep = currentStep === totalSteps - 1;
  const isFirstStep = currentStep === 0;

  return (
    <footer className="bottom-nav">
      <button
        type="button"
        className="btn-back"
        onClick={previousStep}
        disabled={isFirstStep}
      >
        ← Back
      </button>
      <button type="button" className="btn-next" onClick={nextStep}>
        {isLastStep ? "Finish ✓" : "Next step →"}
      </button>
    </footer>
  );
};

export default GuideNavigation;
