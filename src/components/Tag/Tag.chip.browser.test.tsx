import React from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test } from 'vitest'

import { Chip } from './Tag'

// 웹 Chip 의 tone → 클래스와 같아야 한다(클라는 import 만 바꾼다).
const WEB_CHIP_TONE = {
  neutral: 'bg-fill text-sub',
  brand: 'bg-soft text-ink',
  ok: 'bg-ok-soft text-ok',
  info: 'bg-info-soft text-info',
  danger: 'bg-danger-soft text-danger',
} as const

test.each(Object.entries(WEB_CHIP_TONE))('Chip tone=%s → %s', (tone, classes) => {
  const host = document.createElement('div')
  document.body.append(host)
  React.act(() =>
    createRoot(host).render(
      <Chip tone={tone as keyof typeof WEB_CHIP_TONE} className="extra">
        칩
      </Chip>,
    ),
  )
  const el = host.querySelector('span')!
  const cls = el.className.split(/\s+/)
  for (const c of classes.split(' ')) expect(cls).toContain(c)
  // 웹 Chip 모양: 22 · px-2 · gap-1 · r6 · 11 · 줄높이 1 · semibold · 안 눌림
  for (const c of ['h-[22px]', 'px-2', 'gap-1', 'rounded-ui-sm', 'text-ui-2xs', 'leading-none', 'font-semibold', 'shrink-0', 'extra'])
    expect(cls).toContain(c)
  expect(el.textContent).toBe('칩')
})

test('Chip 기본 tone 은 neutral(회색)', () => {
  const host = document.createElement('div')
  document.body.append(host)
  React.act(() => createRoot(host).render(<Chip>기본</Chip>))
  expect(host.querySelector('span')!.className).toContain('bg-fill')
})
