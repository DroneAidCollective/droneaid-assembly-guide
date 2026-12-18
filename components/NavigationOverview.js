"use client";

import { useEffect, useRef } from "react";
import useMainStore from "@/store/useMainStore";
import guideData from "@/guide-data.json";

const { steps } = guideData;
const SECTION_GROUPS = [];
const seenSections = new Map();
steps.forEach((step, idx) => {
  if (!seenSections.has(step.section)) {
    seenSections.set(step.section, []);
    SECTION_GROUPS.push({
      section: step.section,
      entries: seenSections.get(step.section),
    });
  }
  seenSections.get(step.section).push({ step, idx });
});

const NavigationOverview = () => {
  const { showOverview, closeOverview, currentStep, setStep } = useMainStore();
  const activeItemRef = useRef(null);

  useEffect(() => {
    if (!showOverview) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeOverview();
    };
    window.addEventListener("keydown", handleKeyDown);

    const timeoutId = setTimeout(() => {
      activeItemRef.current?.scrollIntoView({
        block: "center",
        behavior: "smooth",
      });
    }, 50);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      clearTimeout(timeoutId);
    };
  }, [showOverview, currentStep, closeOverview]);

  const handleStepClick = (stepIndex) => {
    setStep(stepIndex);
    closeOverview();
  };

  return (
    <>
      <div
        className={`drawer-backdrop${showOverview ? " open" : ""}`}
        onClick={closeOverview}
      />
      <aside
        className={`drawer${showOverview ? " open" : ""}`}
        aria-label="Manual Index"
        aria-hidden={!showOverview}
      >
        <div className="drawer-header">
          <h2>Assembly Index</h2>
          <button
            type="button"
            className="close-btn"
            onClick={closeOverview}
            aria-label="Close index"
          >
            ✕
          </button>
        </div>
        <div className="drawer-list">
          {SECTION_GROUPS.map((group) => (
            <div key={group.section}>
              <div className="toc-group-title">{group.section}</div>
              {group.entries.map(({ step, idx }) => {
                const isActive = idx === currentStep;
                return (
                  <button
                    type="button"
                    key={step.num}
                    ref={isActive ? activeItemRef : null}
                    className={`toc-item${isActive ? " active" : ""}`}
                    onClick={() => handleStepClick(idx)}
                  >
                    <span className="toc-num">{step.num}</span>
                    <span>{step.title}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </aside>
    </>
  );
};

export default NavigationOverview;
