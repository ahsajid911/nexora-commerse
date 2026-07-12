import type { Meta, StoryObj } from "@storybook/react";

import { Badge } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "success", "error", "warning"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    children: "New",
    variant: "default",
  },
};

export const Success: Story = {
  args: {
    children: "In Stock",
    variant: "success",
  },
};

export const Error: Story = {
  args: {
    children: "Out of Stock",
    variant: "error",
  },
};

export const Warning: Story = {
  args: {
    children: "Low Stock",
    variant: "warning",
  },
};
