"use client";

import { createContext, useContext } from "react";

export type Variant = "editorial" | "warm";

const VariantContext = createContext<Variant>("editorial");

export function VariantProvider({
  variant,
  children,
}: {
  variant: Variant;
  children: React.ReactNode;
}) {
  return <VariantContext.Provider value={variant}>{children}</VariantContext.Provider>;
}

export function useVariant() {
  return useContext(VariantContext);
}
