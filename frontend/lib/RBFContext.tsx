"use client";

import { createContext, useContext } from "react";
import { useRBFEngine } from "./useRBFEngine";

const RBFContext = createContext<any>(null);

export function RBFProvider({
  revenue,
  children,
}: {
  revenue: number;
  children: React.ReactNode;
}) {
  const engine = useRBFEngine(revenue);

  return (
    <RBFContext.Provider value={engine}>
      {children}
    </RBFContext.Provider>
  );
}

export function useRBF() {
  return useContext(RBFContext);
}
