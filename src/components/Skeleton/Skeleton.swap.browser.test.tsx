import React from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { expect, test, vi } from 'vitest'

import '../../styles/animation.css'
import { Skeleton } from './Skeleton'
import { SkeletonSwap } from './SkeletonGhost'

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

function setup(): { host: HTMLElement; root: Root } {
  const host = document.createElement('div')
  document.body.append(host)
  return { host, root: createRoot(host) }
}

test('SkeletonSwap: 로딩 중엔 스켈레톤만 — 함수 children 은 부르지 않는다', () => {
  const { host, root } = setup()
  const content = vi.fn(() => <b data-testid="content">내용</b>)
  React.act(() => root.render(<SkeletonSwap loading skeleton={<i data-testid="skel" />}>{content}</SkeletonSwap>))
  expect(host.querySelector('[data-testid=skel]')).not.toBeNull()
  expect(host.querySelector('[data-testid=content]')).toBeNull()
  expect(content).not.toHaveBeenCalled()
})

test('SkeletonSwap: 로딩이 끝나면 내용을 그리고, 스켈레톤을 본 화면이라 고스트를 덮었다가 치운다', async () => {
  const { host, root } = setup()
  const content = vi.fn(() => <b data-testid="content">내용</b>)
  const ui = (loading: boolean) => (
    <SkeletonSwap loading={loading} skeleton={<i data-testid="skel" />}>
      {content}
    </SkeletonSwap>
  )
  React.act(() => root.render(ui(true)))
  React.act(() => root.render(ui(false)))
  expect(content).toHaveBeenCalled()
  expect(host.querySelector('[data-testid=content]')).not.toBeNull()
  const ghost = host.querySelector('.skeleton-ghost')
  expect(ghost?.querySelector('[data-testid=skel]')).not.toBeNull()
  // 240ms 전환(transitionend) 또는 1200ms 안전망 안에 사라진다
  await wait(1400)
  expect(host.querySelector('.skeleton-ghost')).toBeNull()
  expect(host.querySelector('[data-testid=content]')).not.toBeNull()
})

test('SkeletonSwap: 스켈레톤을 본 적 없는 화면(캐시)은 고스트 없이 바로 그린다', () => {
  const { host, root } = setup()
  React.act(() =>
    root.render(
      <SkeletonSwap loading={false} skeleton={<i data-testid="skel" />}>
        <b data-testid="content">내용</b>
      </SkeletonSwap>,
    ),
  )
  expect(host.querySelector('[data-testid=content]')).not.toBeNull()
  expect(host.querySelector('.skeleton-ghost')).toBeNull()
})

// 관찰자를 모듈 최상위 → 마운트(effect)로 옮긴 변경의 회귀: 다른 때 생긴 스켈레톤도 펄스 위상이 문서 시간 0 에 맞는다.
test('펄스 위상 맞춤: 나중에 붙은 스켈레톤도 startTime 0', async () => {
  const pulse = (el: Element) =>
    el.getAnimations().find((a) => (a as CSSAnimation).animationName === 'skeletonPulse')
  const { host, root } = setup()
  React.act(() => root.render(<Skeleton data-testid="a" className="h-4 w-10" />))
  await wait(150)
  const later = setup()
  React.act(() => later.root.render(<Skeleton data-testid="b" className="h-4 w-10" />))
  await wait(50)
  const a = pulse(host.querySelector('[data-testid=a]')!)
  const b = pulse(later.host.querySelector('[data-testid=b]')!)
  expect(a?.startTime).toBe(0)
  expect(b?.startTime).toBe(0)
})
