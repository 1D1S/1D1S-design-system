import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import {
  BookOpen,
  Code2,
  Dumbbell,
  Flame,
  Flag,
  Gamepad2,
  GraduationCap,
  Music,
  Wallet,
} from '../Icons';
import { Chip, Tag } from './Tag';
import { FilterChip } from './FilterChip';

const meta: Meta<typeof Tag> = {
  title: 'Display/Tag',
  component: Tag,
  tags: ['autodocs'],
  argTypes: {
    tone: {
      control: 'select',
      options: ['gray', 'brand', 'mint', 'blue', 'red', 'green'],
    },
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'chip'],
    },
    pill: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Tag>;

export const Default: Story = {
  args: { tone: 'brand', size: 'md', children: '운동' },
};

export const Tones: Story = {
  render: () => (
    <div className="flex items-center gap-2 flex-wrap">
      <Tag tone="gray">개인</Tag>
      <Tag tone="brand">운동</Tag>
      <Tag tone="mint">독서</Tag>
      <Tag tone="blue">건강</Tag>
      <Tag tone="red">긴급</Tag>
      <Tag tone="green">성장</Tag>
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Tag tone="brand" size="xs">xs</Tag>
      <Tag tone="brand" size="sm">sm</Tag>
      <Tag tone="brand" size="md">md</Tag>
      <Tag tone="brand" size="lg">lg</Tag>
    </div>
  ),
};

export const WithIcon: Story = {
  render: () => (
    <div className="flex items-center gap-2 flex-wrap">
      <Tag tone="brand" icon={<Flag className="h-3 w-3" />}>아침 30분 러닝하기</Tag>
      <Tag tone="brand" icon="🔥">14일 연속</Tag>
      <Tag tone="mint" size="sm" icon={<Flame className="h-2.5 w-2.5" />}>HOT</Tag>
    </div>
  ),
};

export const Square: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Tag tone="brand" pill={false}>운동</Tag>
      <Tag tone="gray" pill={false}>개인</Tag>
    </div>
  ),
};

export const FilterChips: StoryObj<typeof FilterChip> = {
  render: () => {
    const [active, setActive] = useState('운동');
    const cats: { label: string; icon: React.ReactNode }[] = [
      { label: '운동', icon: <Dumbbell className="h-3.5 w-3.5" /> },
      { label: '독서', icon: <BookOpen className="h-3.5 w-3.5" /> },
      { label: '공부', icon: <GraduationCap className="h-3.5 w-3.5" /> },
      { label: '개발', icon: <Code2 className="h-3.5 w-3.5" /> },
      { label: '음악', icon: <Music className="h-3.5 w-3.5" /> },
      { label: '여가', icon: <Gamepad2 className="h-3.5 w-3.5" /> },
      { label: '경제', icon: <Wallet className="h-3.5 w-3.5" /> },
    ];
    return (
      <div className="flex items-center gap-2 flex-wrap">
        {cats.map((c) => (
          <FilterChip
            key={c.label}
            active={active === c.label}
            icon={c.icon}
            onClick={() => setActive(c.label)}
          >
            {c.label}
          </FilterChip>
        ))}
      </div>
    );
  },
};

export const FilterChipSizes: StoryObj<typeof FilterChip> = {
  render: () => (
    <div className="flex items-center gap-3">
      <FilterChip size="sm" active>전체</FilterChip>
      <FilterChip size="md" active>전체</FilterChip>
      <FilterChip size="lg" active>전체</FilterChip>
    </div>
  ),
};

/** Chip — Tag(size="chip") 프리셋. 1D1S 웹 Chip 과 같은 모양(22 · r6 · 11 semibold). */
export const Chips: Story = {
  render: () => (
    <div className="flex items-center gap-2">
      <Chip>개인</Chip>
      <Chip tone="brand">진행 중</Chip>
      <Chip tone="ok">완료</Chip>
      <Chip tone="info">모집 중</Chip>
      <Chip tone="danger">마감</Chip>
    </div>
  ),
};

/** 좁은 줄에서도 칩은 눌리지 않는다(shrink-0). */
export const ChipsInTightRow: Story = {
  render: () => (
    <div className="flex w-48 items-center gap-1.5 overflow-hidden rounded-ui-sm bg-fill p-2">
      <Chip tone="brand">진행 중</Chip>
      <span className="truncate text-ui-xs text-sub">아주 긴 챌린지 제목이 옆에 붙는 경우</span>
    </div>
  ),
};

export const ChipsDark: Story = { ...Chips, globals: { theme: 'dark' } };
