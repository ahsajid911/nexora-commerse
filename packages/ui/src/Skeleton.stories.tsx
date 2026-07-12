import type { Meta, StoryObj } from "@storybook/react";

import { Skeleton } from "./Skeleton";

const meta: Meta<typeof Skeleton> = {
  title: "Components/Skeleton",
  component: Skeleton,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {
  args: {
    className: "w-48 h-4",
  },
};

export const Avatar: Story = {
  args: {
    className: "w-12 h-12 rounded-full",
  },
};

export const CardSkeleton: Story = {
  render: () => (
    <div className="w-72 space-y-3">
      <Skeleton className="w-full h-48 rounded-lg" />
      <Skeleton className="w-3/4 h-4" />
      <Skeleton className="w-1/2 h-4" />
    </div>
  ),
};
