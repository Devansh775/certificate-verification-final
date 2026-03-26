import React from 'react';
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// Utility for class merging
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const Card = ({ children, className }) => {
  return (
    <div className={cn("glass-card p-6", className)}>
      {children}
    </div>
  );
};
