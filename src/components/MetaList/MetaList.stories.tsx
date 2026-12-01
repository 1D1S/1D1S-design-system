import type { Meta, StoryObj } from '@storybook/react-vite';
import { CalendarDays, Heart, MessageCircle, Users } from 'lucide-react';
import { MetaList } from './MetaList';

const meta: Meta<typeof MetaList> = {
  title: 'Display/MetaList',
  component: MetaList,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof MetaList>;

/** 글자 크기·색은 부모가 정한다. 가운뎃점 없이 간격으로 나눈다. */
export const Default: Story = {
  args: {
    className: 'text-ui-xs text-sub',
    items: [
      { icon: Users, label: '128명' },
      { icon: CalendarDays, label: '12.1 ~ 12.31' },
      '매일 인증',
    ],
  },
};

/** 거짓값(null·undefined·false)은 거른다. */
export const SkipsFalsy: Story = {
  args: {
    className: 'text-ui-xs text-sub',
    items: ['공개', null, false, undefined, { icon: Heart, label: 24 }],
  },
};

/** 한 줄을 넘으면 마지막 항목만 말줄임. */
export const Truncates: Story = {
  render: () => (
    <div className="w-56 rounded-ui-sm bg-fill p-2">
      <MetaList
        className="text-ui-xs text-sub"
        items={[
          { icon: Heart, label: 24 },
          { icon: MessageCircle, label: 8 },
          '아주 긴 마지막 항목은 폭이 모자라면 말줄임표로 끝난다',
        ]}
      />
    </div>
  ),
};

export const Dark: Story = { ...Truncates, globals: { theme: 'dark' } };
