import React from 'react';
import { twMerge } from 'tailwind-merge';

export function Card({
  children,
  className,
  noPadding = false,
  ...props
}) {
  return (
    <div
      className={twMerge(
        "bg-white dark:bg-slate-900 rounded-lg border border-border-light dark:border-border-dark shadow-sm overflow-hidden",
        !noPadding && "p-6",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
