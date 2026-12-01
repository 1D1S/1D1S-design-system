import { cn } from '../../lib/utils';
import React from 'react';

const SIZE = {
  xs: 'size-4',
  sm: 'size-[18px]',
  md: 'size-5',
  lg: 'size-6',
  xl: 'size-7',
} as const;

const TONE = {
  // 면 위 대기(목록 끝 더 불러오기 · 시트 로딩)
  muted: 'border-mute border-t-transparent',
  line: 'border-line border-t-transparent',
  // 버튼 안 — 버튼 글자색을 따른다
  current: 'border-current border-t-transparent',
  // 주황 버튼 · 사진 위 흰 링
  onBrand: 'border-fixed-white/40 border-t-fixed-white',
} as const;

/** 불러오는 중 링 — 1D1S 웹 인라인 스피너(14곳)의 공용판. */
export function Spinner({
  size = 'md',
  tone = 'muted',
  thick = false,
  label = '불러오는 중',
  className,
}: {
  size?: keyof typeof SIZE;
  tone?: keyof typeof TONE;
  /** 2.5px(큰 링 · 사진 위). 기본 2px. */
  thick?: boolean;
  /** 스크린리더 문구. 장식(버튼 라벨이 따로 있음)이면 null. */
  label?: string | null;
  className?: string;
}): React.ReactElement {
  return (
    <span
      {...(label
        ? { role: 'status', 'aria-label': label }
        : { 'aria-hidden': true })}
      className={cn(
        'inline-block shrink-0 animate-spin rounded-full',
        thick ? 'border-[2.5px]' : 'border-2',
        SIZE[size],
        TONE[tone],
        className
      )}
    />
  );
}
