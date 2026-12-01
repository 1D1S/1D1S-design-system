import type { Meta, StoryObj } from '@storybook/react-vite';
import { SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { FilterPill } from './FilterPill';

const meta: Meta<typeof FilterPill> = {
  title: 'Form/FilterPill',
  component: FilterPill,
  tags: ['autodocs'],
  args: { selected: false, children: '운동' },
};

export default meta;
type Story = StoryObj<typeof FilterPill>;

export const Default: Story = {};

export const Selected: Story = { args: { selected: true, children: '전체' } };

const CATS = ['전체', '운동', '공부', '독서', '건강', '취미'];

/** 높이 36 알약. 선택 = bg-fg text-bg, 비선택 = bg-fill. */
export const Row: Story = {
  render: function RowStory() {
    const [cat, setCat] = useState('전체');
    return (
      <div className="flex w-80 gap-2 overflow-x-auto">
        <FilterPill
          selected={false}
          icon={<SlidersHorizontal className="size-4" aria-hidden />}
        >
          필터
        </FilterPill>
        {CATS.map((c) => (
          <FilterPill key={c} selected={cat === c} onClick={() => setCat(c)}>
            {c}
          </FilterPill>
        ))}
      </div>
    );
  },
};

export const Dark: Story = { ...Row, globals: { theme: 'dark' } };
