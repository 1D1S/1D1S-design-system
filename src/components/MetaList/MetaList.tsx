import type { LucideIcon } from 'lucide-react';
import { cn } from '../../lib/utils';
import React from 'react';

export type MetaItem =
  | string
  | { icon?: LucideIcon; label: React.ReactNode }
  | null
  | undefined
  | false;

/**
 * 수치·날짜 메타 한 줄 — 중점으로 잇지 않고 (아이콘 +) 레이블을 간격으로 나열한다.
 * 한 줄을 넘으면 마지막 항목이 말줄임된다. 글자 크기·색은 부모가 정한다.
 */
export function MetaList({
  items,
  className,
}: {
  items: MetaItem[];
  className?: string;
}): React.ReactElement {
  const shown = items
    .filter((item): item is Exclude<MetaItem, null | undefined | false> =>
      Boolean(item)
    )
    .map((item) => (typeof item === 'string' ? { label: item } : item));
  return (
    <span
      className={cn(
        'flex min-w-0 items-center gap-x-2.5 overflow-hidden',
        className
      )}
    >
      {shown.map(({ icon: Icon, label }, index) => (
        <span
          // 고정된 짧은 목록 — 순서가 바뀌지 않는다.

          key={index}
          className={cn(
            'inline-flex items-center gap-1 whitespace-nowrap',
            index === shown.length - 1 ? 'min-w-0' : 'shrink-0'
          )}
        >
          {Icon ? (
            <Icon className="size-[1.05em] shrink-0 opacity-70" aria-hidden />
          ) : null}
          <span className="truncate">{label}</span>
        </span>
      ))}
    </span>
  );
}
