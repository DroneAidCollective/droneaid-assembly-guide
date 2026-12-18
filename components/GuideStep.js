"use client";

import { useEffect, useRef } from "react";
import useMainStore from "@/store/useMainStore";
import guideData from "@/guide-data.json";
import StepContent from "./StepContent";
import ImageContent from "./Content/ImageContent";

const GuideStep = () => {
  const { currentStep, nextStep, previousStep } = useMainStore();
  const { steps } = guideData;
  const step = steps[currentStep];
  const containerRef = useRef(null);
  const touchStartRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = 0;
    }
    window.scrollTo(0, 0);
  }, [currentStep]);

  if (!step) return null;

  const handleTouchStart = (e) => {
    const touch = e.changedTouches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.screenX, y: touch.screenY };
  };

  const handleTouchEnd = (e) => {
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.screenX - touchStartRef.current.x;
    const dy = touch.screenY - touchStartRef.current.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0 && currentStep < steps.length - 1) {
        nextStep();
      } else if (dx > 0 && currentStep > 0) {
        previousStep();
      }
    }
  };

  const fileName = step.file || `image_step_${step.num}.jpg`;
  const hasTopPhotos = Boolean(step.topPhotos && step.topPhotos.length > 0);

  return (
    <main
      className="step-container"
      ref={containerRef}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="step-header">
        <span className="step-badge">{step.num}</span>
        <h1 className="step-title">{step.title}</h1>
      </div>

      {hasTopPhotos && (
        <>
          <div className="photo-card">
            {step.topPhotos.map((photo, idx) => (
              <ImageContent
                key={`${step.num}-top-${photo.file}-${idx}`}
                file={photo.file}
                desc={photo.desc}
                stepNum={step.num}
                photoSize={photo.photoSize}
              />
            ))}
          </div>
          <div className="banner-divider" />
        </>
      )}

      <StepContent blocks={step.blocks} />

      <div className="photo-card">
        <ImageContent
          key={`${step.num}-${fileName}`}
          file={fileName}
          desc={step.photo || step.title}
          stepNum={step.num}
          photoSize={step.photoSize}
        />
      </div>
    </main>
  );
};

export default GuideStep;
