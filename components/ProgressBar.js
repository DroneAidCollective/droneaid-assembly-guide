"use client";

import useMainStore from "@/store/useMainStore";
import guideData from "@/guide-data.json";

const ProgressBar = () => {
  const { currentStep, openOverview } = useMainStore();
  const { steps } = guideData;
  const totalSteps = steps.length;
  const step = steps[currentStep];
  const progress = ((currentStep + 1) / totalSteps) * 100;

  return (
    <header className="top-bar">
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progress}%` }} />
      </div>
      <span className="step-counter">
        {step ? step.num : currentStep + 1} / {totalSteps}
      </span>
      <button
        type="button"
        className="menu-btn"
        onClick={openOverview}
        aria-label="Open table of contents"
      >
        <span />
        <span />
        <span />
      </button>
    </header>
  );
};

export default ProgressBar;
