"use client";

import { useEffect, useState } from "react";

export function useCountUp(target: number, duration = 800) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const steps = 30;
    const increment = target / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      start += increment;

      if (currentStep >= steps) {
        setValue(target);
        clearInterval(interval);
      } else {
        setValue(Math.round(start));
      }
    }, duration / steps);

    return () => clearInterval(interval);
  }, [target, duration]);

  return value;
}