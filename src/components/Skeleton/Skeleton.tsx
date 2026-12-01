'use client';

import { cn } from '../../lib/utils';
import React, { useEffect } from 'react';

import { alignPulsesOnMount } from './alignPulses';

type SkeletonShape = 'rect' | 'rounded' | 'pill' | 'circle' | 'text';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  shape?: SkeletonShape;
  /**
   * 펄스 애니메이션 여부. 기본 true.
   *
   * false 는 "곧 실제 값으로 채워질 자리"를 조용히 잡아둘 때 쓴다. 이미
   * 실제 콘텐츠(제목·소개 등)가 보이는 화면에 펄스가 섞이면, 사용자
   * 눈에는 로딩이 아니라 화면이 번쩍이는 것으로 읽힌다.
   */
  pulse?: boolean;
}

const SHAPE_CLASS: Record<SkeletonShape, string> = {
  rect: '',
  rounded: 'rounded-md',
  pill: 'rounded-full',
  circle: 'rounded-full',
  text: 'rounded-sm',
};

export function Skeleton({
  shape = 'rounded',
  pulse = true,
  className,
  ...rest
}: SkeletonProps): React.ReactElement {
  useEffect(() => {
    alignPulsesOnMount();
  }, []);
  return (
    <div
      aria-hidden
      className={cn(
        pulse && 'skeleton-pulse',
        // 자리표시 조각은 자기 토큰을 쓴다(앱 AppColors.skeleton) —
        // **카드 면 위에 얹히는 회색**이라 바탕보다는 밝고 카드보다는
        // 어둡다. gray-200 은 바탕보다 어두워 카드에 뚫린 구멍처럼 보였고,
        // 다크에서는 카드보다 환하게 도드라졌다.
        'bg-skeleton',
        SHAPE_CLASS[shape],
        className
      )}
      {...rest}
    />
  );
}

/**
 * 글자 한 줄 자리. 높이를 숫자로 박지 않고 **실화면과 같은 글자 클래스**(text)로
 * 줄 상자를 만든다 — 폭 없는 글자 하나가 줄 높이를 잡는다. 그래서 모바일(lg 미만
 * 글자 +2px)·데스크톱 어느 쪽이든 실제 줄과 높이가 같다.
 */
export function SkeletonLine({
  text,
  bar,
  width,
  className,
}: {
  /** 실화면 줄의 글자 클래스 — 예: 'text-ui-4xl leading-tight' */
  text: string;
  /** 막대 높이 */
  bar: string;
  width: string;
  className?: string;
}): React.ReactElement {
  return (
    <span aria-hidden className={cn('flex items-center', text, className)}>
      {'​'}
      <Skeleton shape="text" className={cn(bar, width)} />
    </span>
  );
}
