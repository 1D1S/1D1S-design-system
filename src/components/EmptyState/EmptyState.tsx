'use client';

import { Text } from '../Text';
import { cn } from '../../lib/utils';
import React from 'react';

/**
 * 빈 화면 일러스트 13종(리디자인 시안 'JiwFRbto…'). 예전 4종(트로피·노트·두 사람·노트)을 18개 상황에 돌려 써
 * 검색 결과 없음에 트로피, 로그인·오류에 노트가 나왔다 — 상황마다 뜻이 맞는 그림으로 나눈다.
 * 회색 선(--ill)과 옅은 면(--fill)으로 몸통을 그리고, "무엇이 없는지"를 가리키는 한 곳만 주황. 다크도 같은 규칙.
 */
export type EmptyStateVariant =
  | 'challenge'
  | 'filter'
  | 'search'
  | 'participants'
  | 'diary'
  | 'login'
  | 'friends'
  | 'friendRequest'
  | 'blocked'
  | 'leaderboard'
  | 'notification'
  | 'error'
  | 'notFound';

export interface EmptyStateProps {
  /** 일러스트 종류 */
  variant?: EmptyStateVariant;
  /** 제목(필수) */
  title: string;
  /** 보조 설명(선택) */
  description?: string;
  /** 하단 액션 영역(버튼/링크 등) */
  action?: React.ReactNode;
  /** 일러스트 부드러운 플로팅 모션 사용 여부 */
  animate?: boolean;
  /** 좁은 슬롯용 축소 버전 — 일러스트/여백/텍스트를 작게 */
  compact?: boolean;
  /** 외곽 컨테이너 추가 클래스 */
  className?: string;
}

const ILL = 'var(--ill)';
const BRAND = 'var(--main-800)';
// 몸통(회색 선 + 옅은 면) · 선 · 주황 선 · 주황 면
const BODY = { stroke: ILL, strokeWidth: 3, fill: 'var(--fill)' } as const;
const LINE = { stroke: ILL, strokeWidth: 3 } as const;
const ACCENT = { stroke: BRAND, strokeWidth: 3 } as const;
const ACCENT_FILL = { fill: BRAND, stroke: 'none' } as const;
const WHITE = {
  stroke: '#fff',
  strokeWidth: 3,
  strokeLinecap: 'round',
} as const;
const DASHED = {
  stroke: BRAND,
  strokeWidth: 3,
  strokeDasharray: '4 4.4',
} as const;

const PERSON = (
  <>
    <circle cx="30" cy="24" r="10" {...BODY} />
    <path d="M12 58c0-10 8-17 18-17s18 7 18 17z" {...BODY} />
  </>
);

const ART: Record<EmptyStateVariant, React.ReactNode> = {
  challenge: (
    <>
      <path d="M22 62V10" {...LINE} />
      <path
        d="M22 13h30l-7 11 7 11H22z"
        {...BODY}
        fill="var(--soft)"
        stroke={BRAND}
      />
      <path d="M14 62h20" {...LINE} />
    </>
  ),
  filter: (
    <>
      <path d="M12 14h44L40 34v16l-8 5V34z" {...BODY} />
      <circle cx="52" cy="50" r="11" {...ACCENT_FILL} />
      <path d="M47 50h10" {...WHITE} />
    </>
  ),
  search: (
    <>
      <circle cx="31" cy="31" r="17" {...BODY} />
      <path d="M44 44l14 14" {...ACCENT} strokeWidth={5} />
      <path d="M24 28a8 8 0 0 1 8-7" {...LINE} />
    </>
  ),
  participants: (
    <>
      <circle cx="26" cy="24" r="9" {...BODY} />
      <path d="M10 56c0-9 7-15 16-15s16 6 16 15z" {...BODY} />
      {/* pathLength 로 점선이 둘레를 정확히 6번 나눈다 — 4 4.4 는 이음매가
          짧게 남아 원이 찌그러져 보였다. 몸통도 머리 중심 기준 좌우 대칭. */}
      <circle
        cx="49"
        cy="26"
        r="8"
        {...DASHED}
        pathLength={48}
        strokeDasharray="4 4"
        fill="var(--soft)"
      />
      <path d="M38 56c0-7 5-12 11-12s11 5 11 12" {...DASHED} />
    </>
  ),
  diary: (
    <>
      <rect x="14" y="10" width="36" height="50" rx="5" {...BODY} />
      <path d="M23 23h18M23 32h18M23 41h10" {...LINE} />
      <path d="M60 30L42 52l-5 2 2-5 18-22z" {...ACCENT} fill="var(--soft)" />
    </>
  ),
  login: (
    <>
      <path d="M24 32v-8a12 12 0 0 1 24 0v8" {...LINE} />
      <rect x="16" y="32" width="40" height="28" rx="6" {...BODY} />
      <circle cx="36" cy="44" r="4" {...ACCENT_FILL} />
      <path d="M36 47v5" {...ACCENT} />
    </>
  ),
  friends: (
    <>
      {PERSON}
      <circle cx="53" cy="44" r="11" {...ACCENT_FILL} />
      <path d="M53 39v10M48 44h10" {...WHITE} />
    </>
  ),
  friendRequest: (
    <>
      <path d="M10 38l8-22h36l8 22v18H10z" {...BODY} />
      <path d="M10 38h14l4 7h16l4-7h14" {...LINE} />
      <circle cx="54" cy="18" r="6" {...ACCENT_FILL} />
    </>
  ),
  blocked: (
    <>
      {PERSON}
      <circle
        cx="53"
        cy="44"
        r="10"
        fill="var(--bg)"
        stroke={BRAND}
        strokeWidth={3}
      />
      <path d="M46 37l14 14" {...ACCENT} />
    </>
  ),
  leaderboard: (
    <>
      <path d="M8 44h18v16H8zM46 50h18v10H46z" {...BODY} />
      <path d="M27 32h18v28H27z" {...ACCENT} fill="var(--soft)" />
      <path
        d="M36 12l3 6 6 1-4.5 4 1 6L36 26l-5.5 3 1-6L27 19l6-1z"
        {...ACCENT}
        fill={BRAND}
      />
    </>
  ),
  notification: (
    <>
      <path d="M20 48V32a16 16 0 0 1 32 0v16l5 6H15z" {...BODY} />
      <path d="M30 60a6 6 0 0 0 12 0" {...LINE} />
      <path d="M54 10h8l-8 9h8" {...ACCENT} />
    </>
  ),
  error: (
    <>
      <path
        d="M20 52a12 12 0 0 1-1-24 16 16 0 0 1 31-3 12 12 0 0 1 2 27z"
        {...BODY}
      />
      <circle cx="52" cy="50" r="11" {...ACCENT_FILL} />
      <path d="M52 44v6M52 55v.01" {...WHITE} strokeWidth={3.2} />
    </>
  ),
  notFound: (
    <>
      <path d="M16 10h26l14 14v36H16z" {...BODY} />
      <path d="M42 10v14h14" {...LINE} />
      <path
        d="M30 36a6 6 0 1 1 8 5.7c-1.3.5-2 1.5-2 3V46"
        {...ACCENT}
        strokeWidth={3.4}
      />
      <circle cx="36" cy="53" r="2.3" {...ACCENT_FILL} />
    </>
  ),
};

function EmptyIllustration({
  variant,
  size,
}: {
  variant: EmptyStateVariant;
  size: number;
}): React.ReactElement {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 72 72"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className="empty-ill"
    >
      {ART[variant]}
    </svg>
  );
}

// 빈 상태 공용 컴포넌트. 카드 테두리 없이 화면 면 위에 바로 선다(시안). 제목 18 · 설명 회색 한 줄 · 다음 행동.
export function EmptyState({
  variant = 'notFound',
  title,
  description,
  action,
  animate = false,
  compact = false,
  className,
}: EmptyStateProps): React.ReactElement {
  return (
    <div
      className={cn(
        'flex w-full flex-col items-center justify-center text-center',
        compact ? 'gap-2 px-4 py-4' : 'px-7 py-10',
        className
      )}
    >
      <div className={cn(animate && 'empty-float')}>
        <EmptyIllustration variant={variant} size={compact ? 52 : 72} />
      </div>
      <div
        className={cn(
          'flex max-w-[250px] flex-col',
          compact ? 'gap-1' : 'mt-[18px] gap-1.5'
        )}
      >
        {compact ? (
          <Text size="body2" weight="bold" className="text-fg break-keep">
            {title}
          </Text>
        ) : (
          // 18px · 굵게 — 시안. 한글이 낱말 중간에서 줄이 바뀌지 않게(break-keep).
          <p className="text-fg text-ui-heading leading-[1.4] font-bold tracking-[-0.02em] break-keep">
            {title}
          </p>
        )}
        {description ? (
          <p
            className={cn(
              'text-sub break-keep',
              compact ? 'text-ui-xs' : 'text-ui-base leading-[1.55]'
            )}
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? (
        <div className={compact ? 'mt-1' : 'mt-[18px]'}>{action}</div>
      ) : null}
    </div>
  );
}
