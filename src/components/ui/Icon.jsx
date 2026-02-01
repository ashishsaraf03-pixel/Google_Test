import React from 'react';
import { twMerge } from 'tailwind-merge';

export function Icon({ name, className, size = '24px', ...props }) {
  return (
    <span
        className={twMerge("material-symbols-outlined select-none", className)}
        style={{ fontSize: size }}
        {...props}
    >
      {name}
    </span>
  );
}
