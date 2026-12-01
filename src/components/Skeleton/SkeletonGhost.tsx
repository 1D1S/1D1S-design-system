'use client';

import React, { useEffect, useState } from 'react';

import { alignPulsesOnMount } from './alignPulses';

// animation.css 의 skeleton-ghost 는 그려진 뒤 240ms 에 녹는다. 이벤트가 안 올 때(숨은 웹뷰)의 안전망.
const GHOST_MS = 1200;

// 지금 화면에 떠 있는 "코드 로딩용 스켈레톤"의 수.
let fallbacksOnScreen = 0;

/**
 * 화면 코드를 받는 동안 띄우는 스켈레톤(dynamic 의 loading · Suspense 의 fallback)에 같이 넣는다.
 * 그 스켈레톤에서 바로 넘어온 화면은 데이터가 이미 있어도 크로스페이드를 건다 — 표시가
 * 없으면 화면은 "스켈레톤을 본 적 없다"고 여겨 한 번에 바뀐다.
 */
export function SkeletonFallbackMark(): null {
  useEffect(() => {
    fallbacksOnScreen += 1;
    return () => {
      fallbacksOnScreen -= 1;
    };
  }, []);
  return null;
}

/**
 * 이 화면이 스켈레톤을 보여 준 적이 있는가.
 *
 * 캐시에서 바로 나온 화면에는 전환이 필요 없다 — 스켈레톤을 실제로 본 뒤에만
 * 크로스페이드를 건다.
 */
export function useSawSkeleton(loading: boolean): boolean {
  // 화면 코드가 오는 동안의 스켈레톤(SkeletonFallbackMark)을 보고 있었으면 그것도 본 것이다.
  const [saw, setSaw] = useState(() => loading || fallbacksOnScreen > 0);
  if (loading && !saw) {
    setSaw(true);
  }
  return saw;
}

// 폰 한 화면에 들어오는 줄 수(줄 150~180px)보다 조금 넉넉히.
const FIRST_ROWS = 6;
// 크로스페이드(지연 50 + 200)가 끝난 뒤.
const REST_AFTER_MS = 320;

/**
 * 스켈레톤에서 넘어오는 프레임에는 첫 화면의 줄만 그리고, 나머지는 페이드가 끝난 뒤 그린다.
 *
 * 첫 쪽(12줄)을 한 프레임에 다 그리면 그 프레임이 길어져(실측 120~230ms) 스켈레톤이
 * 얼었다가 페이드가 시작된다. 화면 밖 줄은 어차피 안 보이니 뒤로 미룬다.
 * 스켈레톤을 본 적 없는 화면(캐시 · 다시 돌아온 탭)은 처음부터 전부 그린다 — 스크롤 복원이
 * 전체 높이를 필요로 한다.
 */
export function useFirstScreenRows<T>(
  items: T[],
  sawSkeleton: boolean,
  loading: boolean,
  /** 첫 화면에 들어오는 수 — 그리드(데스크톱 공모전 5열)는 줄보다 많다. */
  first = FIRST_ROWS
): T[] {
  const [rest, setRest] = useState(false);
  useEffect(() => {
    if (loading) {
      return undefined;
    }
    const timer = window.setTimeout(() => setRest(true), REST_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [loading]);
  return sawSkeleton && !rest ? items.slice(0, first) : items;
}

/**
 * 스켈레톤 → 내용 크로스페이드의 "나가는 쪽".
 *
 * 내용이 마운트되는 순간 스켈레톤을 그 위에 한 번 더 그려 200ms 동안 사라지게 한다.
 * 내용 쪽에는 `swap-in`(같은 200ms 로 나타남)을 건다. 스켈레톤이 한 번에 사라지고
 * 내용이 뒤따라 나타나면 '툭' 하고 바뀌어 보인다(제보).
 *
 * 자리를 차지하지 않는다(absolute) — 부모가 `relative` 여야 하고, 스켈레톤과 내용의
 * 틀이 같아야 겹쳐 보이지 않는다. 다 사라지면 스스로 없어진다.
 */
export function SkeletonGhost({
  show,
  children,
}: {
  show: boolean;
  children: React.ReactNode;
}): React.ReactElement | null {
  const [gone, setGone] = useState(false);
  // 녹기 시작 — 내용이 **실제로 그려진 뒤**(다음 프레임의 다음 프레임). 예전엔 CSS 지연(50ms)으로 시작했는데, 그 시계는
  // 커밋에서 돌기 시작해 내용 전체를 그리는 긴 첫 프레임(실측 120~230ms) 동안 이미 지나가 버렸다 — 첫 화면에 보인
  // 페이드가 중간부터라 '멈췄다 훅' 건너뛰었다(실기 제보 '뚜둑').
  const [fading, setFading] = useState(false);
  useEffect(() => {
    alignPulsesOnMount();
  }, []);
  useEffect(() => {
    if (!show) {
      return undefined;
    }
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setFading(true));
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [show]);
  // 페이드가 끝나면(animationend) 치운다. 시간으로도 한 번 더 — 숨은 탭(미리 띄워 둔 탭)에서는
  // 요소가 그려지지 않아 이벤트가 오지 않고, 스켈레톤이 DOM 에 남아 펄스만 계속 돈다.
  // 시간을 넉넉히 두는 이유: 첫 프레임이 길면 페이드는 그만큼 늦게 시작한다.
  useEffect(() => {
    if (!show) {
      return undefined;
    }
    const timer = window.setTimeout(() => setGone(true), GHOST_MS);
    return () => window.clearTimeout(timer);
  }, [show]);
  if (!show || gone) {
    return null;
  }
  return (
    <div
      aria-hidden
      className="skeleton-ghost"
      data-out={fading ? '' : undefined}
      onTransitionEnd={(event) => {
        // 이 요소의 투명도 전환이 끝났을 때(안의 조각들 것이 아니라).
        if (event.target === event.currentTarget) {
          setGone(true);
        }
      }}
    >
      {children}
    </div>
  );
}

/**
 * SkeletonSwap 의 "내용 쪽" — 로딩 분기가 화면 앞쪽(early return)에 있어 래퍼로 감쌀 수 없는
 * 화면용. 훅 자리에서 `useSawSkeleton(loading)` 을 부르고, 내용을 이것으로 감싼다.
 */
export function SkeletonReveal({
  sawSkeleton,
  skeleton,
  children,
  className,
}: {
  sawSkeleton: boolean;
  skeleton: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}): React.ReactElement {
  return (
    <div className={className ? `relative ${className}` : 'relative'}>
      <SkeletonGhost show={sawSkeleton}>{skeleton}</SkeletonGhost>
      {children}
    </div>
  );
}

/**
 * 스켈레톤 → 콘텐츠 공용 래퍼.
 *
 * **가이드라인: 스켈레톤→콘텐츠 전환은 일지·챌린지 상세처럼 크로스페이드로 자연스럽게.**
 * `loading ? <스켈레톤/> : <내용/>` 처럼 한 번에 갈아끼우면 '띡' 하고 바뀐다. 이 래퍼는
 * 내용이 처음 그려지는 순간 같은 스켈레톤을 위에 한 번 더 그려 240ms 동안 녹인다
 * (SkeletonGhost · animation.css `.skeleton-ghost`). 내용은 처음부터 불투명이라 바탕이
 * 비치지 않는다. 스켈레톤을 본 적 없는 화면(캐시에서 바로)은 페이드 없이 바로 그린다.
 *
 * 스켈레톤과 내용의 틀(위쪽 시작점·폭)이 같아야 겹쳐 보이지 않는다.
 */
export function SkeletonSwap({
  loading,
  skeleton,
  children,
  className,
}: {
  loading: boolean;
  skeleton: React.ReactNode;
  /** 함수면 로딩이 끝난 뒤에만 부른다 — 데이터가 없을 때 내용을 계산하지 않게. */
  children: React.ReactNode | (() => React.ReactNode);
  className?: string;
}): React.ReactElement {
  const sawSkeleton = useSawSkeleton(loading);
  if (loading) {
    return <>{skeleton}</>;
  }
  return (
    <SkeletonReveal
      sawSkeleton={sawSkeleton}
      skeleton={skeleton}
      className={className}
    >
      {typeof children === 'function' ? children() : children}
    </SkeletonReveal>
  );
}
