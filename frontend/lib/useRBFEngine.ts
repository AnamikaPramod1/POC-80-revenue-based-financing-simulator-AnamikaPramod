"use client";

import { useSimulation } from "./useSimulation";

export function useRBFEngine(revenue: number) {
  const { data, connected } = useSimulation(revenue);

  // Normalize engine shape for consumers of RBFContext
  return {
    data,
    connected,
  };
}

export default useRBFEngine;
