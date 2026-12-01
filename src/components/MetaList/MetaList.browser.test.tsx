import { Users } from 'lucide-react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import { expect, test } from 'vitest'

import { MetaList } from './MetaList'

test('거짓값은 거르고, 마지막 항목만 줄어들며(min-w-0) 나머지는 안 줄어든다(shrink-0)', () => {
  const host = document.createElement('div')
  document.body.append(host)
  React.act(() =>
    createRoot(host).render(
      <MetaList items={['공개', null, false, undefined, { icon: Users, label: '128명' }, '마지막']} />,
    ),
  )
  const items = [...host.firstElementChild!.children] as HTMLElement[]
  expect(items.map((el) => el.textContent)).toEqual(['공개', '128명', '마지막'])
  expect(items[0].className).toContain('shrink-0')
  expect(items[1].className).toContain('shrink-0')
  expect(items[2].className).toContain('min-w-0')
  expect(items[2].className).not.toContain('shrink-0')
  // 아이콘은 객체 항목에만, 레이블은 truncate 로 감싼다
  expect(items[0].querySelector('svg')).toBeNull()
  expect(items[1].querySelector('svg')).not.toBeNull()
  expect(items[2].querySelector('span.truncate')!.textContent).toBe('마지막')
})
