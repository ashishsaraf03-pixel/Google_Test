import React from 'react';
import { twMerge } from 'tailwind-merge';

export function Badge({
  children,
  variant = 'neutral',
  className,
  ...props
}) {
  const baseStyles = "inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset";

  const variants = {
    neutral: "bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-400 ring-slate-500/10 dark:ring-slate-400/20",
    success: "bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 ring-green-600/20 dark:ring-green-500/30",
    warning: "bg-amber-50 dark:bg-amber-900/20 text-amber-700 dark:text-amber-400 ring-amber-600/20 dark:ring-amber-500/30",
    danger: "bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 ring-red-600/10 dark:ring-red-500/20",
    info: "bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 ring-blue-700/10 dark:ring-blue-500/30",
    purple: "bg-purple-50 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 ring-purple-700/10 dark:ring-purple-500/30",
  };

  return (
    <span
      className={twMerge(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </span>
  );
}
