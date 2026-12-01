import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { Button } from '../Button';
import { Skeleton, SkeletonLine } from './Skeleton';
import { SkeletonSwap } from './SkeletonGhost';

const meta: Meta<typeof Skeleton> = {
  title: 'Feedback/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  argTypes: {
    shape: {
      control: 'select',
      options: ['rect', 'rounded', 'pill', 'circle', 'text'],
    },
    pulse: { control: 'boolean' },
  },
  args: { shape: 'rounded', pulse: true, className: 'h-10 w-48' },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {};

function ShapesRow(): React.ReactElement {
  return (
    <div className="flex items-center gap-4">
      <Skeleton shape="rect" className="h-12 w-20" />
      <Skeleton shape="rounded" className="h-12 w-20" />
      <Skeleton shape="pill" className="h-8 w-24" />
      <Skeleton shape="circle" className="size-12" />
      <Skeleton shape="text" className="h-3 w-24" />
    </div>
  );
}

export const Shapes: Story = { render: () => <ShapesRow /> };

/** 글자 한 줄 자리 — 실화면과 같은 글자 클래스로 줄 높이를 잡는다. */
export const Lines: Story = {
  render: () => (
    <div className="flex w-72 flex-col gap-1">
      <SkeletonLine text="text-ui-heading" bar="h-4" width="w-40" />
      <SkeletonLine text="text-ui-base" bar="h-3" width="w-full" />
      <SkeletonLine text="text-ui-base" bar="h-3" width="w-3/4" />
    </div>
  ),
};

/** data-skeleton-group — 자식 펄스를 끄고 컨테이너 하나만 깜빡인다. */
export const Group: Story = {
  render: () => (
    <div data-skeleton-group className="flex w-72 items-center gap-3">
      <Skeleton shape="circle" className="size-10" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton shape="text" className="h-3 w-2/3" />
        <Skeleton shape="text" className="h-3 w-1/2" />
      </div>
    </div>
  ),
};

function Row(): React.ReactElement {
  return (
    <div className="flex w-72 items-center gap-3">
      <Skeleton shape="circle" className="size-10" />
      <div className="flex flex-1 flex-col gap-2">
        <Skeleton shape="text" className="h-3 w-2/3" />
        <Skeleton shape="text" className="h-3 w-1/2" />
      </div>
    </div>
  );
}

/** SkeletonSwap — 스켈레톤을 본 뒤 내용이 오면 240ms 크로스페이드. */
export const Swap: Story = {
  render: function SwapStory() {
    const [loading, setLoading] = useState(true);
    return (
      <div className="flex flex-col gap-4">
        <Button size="sm" onClick={() => setLoading((v) => !v)}>
          {loading ? '내용 불러오기' : '다시 로딩'}
        </Button>
        <SkeletonSwap loading={loading} skeleton={<Row />}>
          <div className="flex w-72 items-center gap-3">
            <div className="size-10 rounded-full bg-main-800" />
            <div className="flex flex-col">
              <span className="text-ui-base font-semibold text-fg">노근</span>
              <span className="text-ui-xs text-sub">오늘 3개 인증</span>
            </div>
          </div>
        </SkeletonSwap>
      </div>
    );
  },
};

export const Dark: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <ShapesRow />
      <Row />
    </div>
  ),
  globals: { theme: 'dark' },
};
