"use client";

import { MotionConfig } from "motion/react";

// "user" respeita a preferência de movimento reduzido do sistema.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
