import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { EmptyState, type EmptyStateVariant } from './EmptyState';

const VARIANTS: EmptyStateVariant[] = [
  'challenge',
  'filter',
  'search',
  'participants',
  'diary',
  'login',
  'friends',
  'friendRequest',
  'blocked',
  'leaderboard',
  'notification',
  'error',
  'notFound',
];

const meta: Meta<typeof EmptyState> = {
  title: 'Feedback/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: VARIANTS },
  },
  args: {
    variant: 'search',
    title: '검색 결과가 없어요',
    description: '다른 검색어로 다시 찾아보세요.',
    animate: false,
    compact: false,
  },
};

export default meta;
type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {};

export const WithAction: Story = {
  args: {
    variant: 'challenge',
    title: '참여 중인 챌린지가 없어요',
    description: '관심 있는 챌린지를 찾아 함께해 보세요.',
    action: <Button size="sm">챌린지 둘러보기</Button>,
  },
};

export const Animated: Story = {
  args: { variant: 'notification', title: '새 알림이 없어요', animate: true },
};

export const Compact: Story = {
  args: {
    variant: 'diary',
    title: '아직 쓴 일지가 없어요',
    description: '오늘의 기록을 남겨 보세요.',
    compact: true,
  },
};

/** 일러스트 13종 — 회색 선(--ill)·옅은 면(--fill), 한 곳만 주황. */
export const AllVariants: Story = {
  render: () => (
    <div className="grid grid-cols-3 gap-2" style={{ width: 720 }}>
      {VARIANTS.map((variant) => (
        <EmptyState key={variant} variant={variant} title={variant} compact />
      ))}
    </div>
  ),
};

export const Dark: Story = {
  ...AllVariants,
  globals: { theme: 'dark' },
};
