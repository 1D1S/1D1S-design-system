import { cn } from '../../lib/utils';
import React from 'react';

/** 필터 칩 — 높이 36 알약. 선택 = `bg-fg text-bg`, 비선택 = `bg-fill`. */
export function FilterPill({
  selected,
  icon,
  className,
  children,
  ...props
}: Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> & {
  selected: boolean;
  icon?: React.ReactNode;
}): React.ReactElement {
  return (
    <button
      type="button"
      className={cn(
        'text-ui-base flex h-9 shrink-0 cursor-pointer items-center gap-1.5',
        'rounded-full px-3.5 font-semibold whitespace-nowrap transition-colors',
        selected ? 'bg-fg text-bg' : 'bg-fill text-fg',
        className
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
