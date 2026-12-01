import React from 'react'
import { createRoot } from 'react-dom/client'
import { afterEach, expect, test } from 'vitest'

import {
  BottomSheet,
  BottomSheetAction,
  BottomSheetContent,
  BottomSheetTitle,
} from '../BottomSheet'
import { Button } from '../Button'
import {
  ConfirmDialog,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from './Dialog'

const roots: ReturnType<typeof createRoot>[] = []
function render(node: React.ReactNode): HTMLElement {
  const host = document.createElement('div')
  document.body.append(host)
  const root = createRoot(host)
  roots.push(root)
  React.act(() => root.render(node))
  return host
}
afterEach(() => {
  React.act(() => roots.splice(0).forEach((r) => r.unmount()))
  document.body.innerHTML = ''
})
const classes = (el: Element | null) => el!.className.split(/\s+/)
// Title·Description 은 Text(span) 로 그려진다 — Radix 가 붙인 aria 연결로 찾는다.
const byAria = (dialog: Element, attr: string) => document.getElementById(dialog.getAttribute(attr)!)

// 클라 dialogStyles.ts 와 같은 모양이어야 한다(클라는 상수를 지우고 prop 으로 바꾼다).
test('Button size="cta" — 52 · r14 · 15 bold · break-keep, pill 이 아닐 때 rounded-2.5 를 이긴다', () => {
  const host = render(<Button size="cta" variant="secondary">취소</Button>)
  const btn = classes(host.querySelector('button'))
  for (const c of ['h-[52px]', 'px-5', 'rounded-ui-2xl', 'break-keep', 'bg-fill', 'text-fg']) expect(btn).toContain(c)
  expect(btn).not.toContain('rounded-2.5')
  const label = classes(host.querySelector('button > span'))
  expect(label).toContain('text-ui-lg')
  expect(label).toContain('font-bold')
  expect(label).not.toContain('text-sm')
})

test('Button size="cta" pill 이면 rounded-full', () => {
  const host = render(<Button size="cta" pill>시작</Button>)
  const btn = classes(host.querySelector('button'))
  expect(btn).toContain('rounded-full')
  expect(btn).not.toContain('rounded-ui-2xl')
})

test('Button size="cta" asChild 도 같은 글자', () => {
  const host = render(<Button size="cta" asChild><a href="#x">이동</a></Button>)
  const a = classes(host.querySelector('a'))
  for (const c of ['h-[52px]', 'rounded-ui-2xl', 'text-ui-lg', 'font-bold']) expect(a).toContain(c)
})

test('Dialog 프리셋 — heading 18 · body 15 · footer bare', () => {
  render(
    <Dialog open>
      <DialogContent>
        <DialogTitle size="heading">제목</DialogTitle>
        <DialogDescription size="body">설명</DialogDescription>
        <DialogFooter variant="bare" data-testid="f" />
      </DialogContent>
    </Dialog>,
  )
  const dialog = document.querySelector('[role="dialog"]')!
  expect(classes(dialog)).toContain('bg-bg')
  expect(classes(dialog)).not.toContain('bg-white')
  const title = classes(byAria(dialog, 'aria-labelledby'))
  expect(title).toContain('text-ui-heading')
  expect(title).not.toContain('text-lg')
  const desc = classes(byAria(dialog, 'aria-describedby'))
  expect(desc).toContain('text-ui-lg')
  expect(desc).not.toContain('text-sm')
  const footer = classes(dialog.querySelector('[data-testid="f"]'))
  for (const c of ['gap-2', 'px-5', 'pt-1', 'pb-5']) expect(footer).toContain(c)
  expect(footer).not.toContain('border-t')
  expect(footer).not.toContain('py-3.5')
})

test('Dialog 기본값은 그대로 — 제목 16 · 설명 14 · 윗줄 푸터', () => {
  render(
    <Dialog open>
      <DialogContent>
        <DialogTitle>제목</DialogTitle>
        <DialogDescription>설명</DialogDescription>
        <DialogFooter data-testid="f" />
      </DialogContent>
    </Dialog>,
  )
  const dialog = document.querySelector('[role="dialog"]')!
  expect(classes(byAria(dialog, 'aria-labelledby'))).toContain('text-lg')
  expect(classes(byAria(dialog, 'aria-describedby'))).toContain('text-sm')
  const footer = classes(dialog.querySelector('[data-testid="f"]'))
  for (const c of ['border-t', 'border-line', 'py-3.5']) expect(footer).toContain(c)
})

test('ConfirmDialog 판도 bg-bg', () => {
  render(<ConfirmDialog open title="확인" />)
  expect(classes(document.querySelector('[role="dialog"]'))).toContain('bg-bg')
})

test('BottomSheet — 판 bg-bg · 제목 text-fg · 닫기 시맨틱', () => {
  render(
    <BottomSheet open>
      <BottomSheetContent showClose>
        <BottomSheetTitle>시트</BottomSheetTitle>
      </BottomSheetContent>
    </BottomSheet>,
  )
  const sheet = document.querySelector('[role="dialog"]')!
  expect(classes(sheet)).toContain('bg-bg')
  // 라이트 픽셀 불변: 제목은 라이트에서 예전 text-black(#111) 그대로, 다크만 fg.
  const title = classes(byAria(sheet, 'aria-labelledby'))
  expect(title).toContain('text-black')
  expect(title).toContain('dark:text-fg')
  expect(title).not.toContain('text-fg')
  const close = classes(sheet.querySelector('button[aria-label="닫기"]'))
  for (const c of ['text-sub', 'hover:bg-fill', 'hover:text-fg']) expect(close).toContain(c)
})

test('BottomSheetAction — 클라 SHEET_ROW 모양 · tone', () => {
  const host = render(
    <>
      <BottomSheetAction icon={<svg data-testid="i" />}>수정</BottomSheetAction>
      <BottomSheetAction tone="danger" className="extra">신고</BottomSheetAction>
    </>,
  )
  const [a, b] = host.querySelectorAll('button')
  const ca = classes(a)
  for (const c of ['rounded-ui-xl', 'text-ui-lg', 'min-h-[52px]', 'w-full', 'gap-3.5', 'px-1', 'font-medium', 'active:bg-fill', 'text-fg'])
    expect(ca).toContain(c)
  expect(a.type).toBe('button')
  expect(a.firstElementChild?.getAttribute('data-testid')).toBe('i')
  expect(classes(b)).toContain('text-danger')
  expect(classes(b)).not.toContain('text-fg')
  expect(classes(b)).toContain('extra')
})

// 라이트 픽셀 불변 — 기본값에서 바뀐 클래스는 라이트 값이 같은 것끼리만 바뀌었다(white=bg #fff · gray-100=fill · gray-500=sub · gray-900=fg).
// 라이트 값이 다른 토큰으로 바뀌면 여기서 걸린다.
test('라이트 불변 — Dialog 닫기 글자는 text-gray-700 그대로, 판·닫기 면은 같은 값 토큰', () => {
  render(
    <Dialog open>
      <DialogContent>
        <DialogTitle>제목</DialogTitle>
      </DialogContent>
    </Dialog>,
  )
  const dialog = document.querySelector('[role="dialog"]')!
  const btns = dialog.querySelectorAll('button')
  const close = btns[btns.length - 1]
  const c = classes(close)
  expect(c).toContain('text-gray-700')
  expect(c).toContain('bg-fill')
  expect(c).not.toContain('text-sub')
})
