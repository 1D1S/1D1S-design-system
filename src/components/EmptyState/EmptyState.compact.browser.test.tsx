import React from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test } from 'vitest'

import { EmptyState } from './EmptyState'

function mount(ui: React.ReactElement): HTMLElement {
  const host = document.createElement('div')
  document.body.append(host)
  React.act(() => createRoot(host).render(ui))
  return host
}

test('기본: 일러스트 72 · 제목 18(text-ui-heading) · 설명 text-ui-base · 액션 mt-[18px]', () => {
  const host = mount(
    <EmptyState variant="search" title="없어요" description="설명" action={<button>다시</button>} />,
  )
  const svg = host.querySelector('svg.empty-ill')!
  expect(svg.getAttribute('width')).toBe('72')
  const title = [...host.querySelectorAll('p')].find((p) => p.textContent === '없어요')!
  expect(title.className).toContain('text-ui-heading')
  const desc = [...host.querySelectorAll('p')].find((p) => p.textContent === '설명')!
  expect(desc.className).toContain('text-ui-base')
  expect(host.querySelector('button')!.parentElement!.className).toBe('mt-[18px]')
})

test('compact: 일러스트 52 · 제목은 DS Text · 설명 text-ui-xs · 액션 mt-1', () => {
  const host = mount(
    <EmptyState compact variant="diary" title="없어요" description="설명" action={<button>쓰기</button>} />,
  )
  expect(host.querySelector('svg.empty-ill')!.getAttribute('width')).toBe('52')
  // 제목이 <p className="text-ui-heading"> 가 아니라 Text 로 그려진다
  expect([...host.querySelectorAll('p')].some((p) => p.className.includes('text-ui-heading'))).toBe(false)
  const desc = [...host.querySelectorAll('p')].find((p) => p.textContent === '설명')!
  expect(desc.className).toContain('text-ui-xs')
  expect(host.querySelector('button')!.parentElement!.className).toBe('mt-1')
})

test('animate 는 empty-float 를 건다 · 기본 variant 는 notFound', () => {
  const plain = mount(<EmptyState title="a" />)
  expect(plain.querySelector('.empty-float')).toBeNull()
  const floating = mount(<EmptyState title="a" animate />)
  expect(floating.querySelector('.empty-float svg.empty-ill')).not.toBeNull()
})
