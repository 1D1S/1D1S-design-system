import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../Button';
import { Spinner } from './Spinner';

const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
const TONES = ['muted', 'line', 'current', 'onBrand'] as const;

const meta: Meta<typeof Spinner> = {
  title: 'Feedback/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: SIZES },
    tone: { control: 'select', options: TONES },
    thick: { control: 'boolean' },
  },
  args: { size: 'md', tone: 'muted', thick: false },
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = {};

/** tone × size. onBrand 는 주황·사진 위에서 쓰는 흰 링이라 주황 면 위에 놓는다. */
export const Matrix: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {TONES.map((tone) => (
        <div
          key={tone}
          className={
            tone === 'onBrand'
              ? 'flex items-center gap-4 rounded-ui-sm bg-main-800 p-2'
              : 'flex items-center gap-4 p-2 text-fg'
          }
        >
          <span
            className={
              tone === 'onBrand'
                ? 'w-16 text-ui-xs text-fixed-white'
                : 'w-16 text-ui-xs text-sub'
            }
          >
            {tone}
          </span>
          {SIZES.map((size) => (
            <Spinner key={size} tone={tone} size={size} />
          ))}
          <Spinner tone={tone} size="xl" thick />
        </div>
      ))}
    </div>
  ),
};

/** 버튼 안 — current 는 버튼 글자색을 따른다. 라벨이 따로 있으니 label={null}. */
export const InButton: Story = {
  render: () => (
    <Button disabled>
      <Spinner tone="current" size="xs" label={null} />
      저장 중
    </Button>
  ),
};

export const Dark: Story = { ...Matrix, globals: { theme: 'dark' } };
