import type { Meta, StoryObj } from "@storybook/react";

import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Components/Input",
  component: Input,
  tags: ["autodocs"],
  argTypes: {
    hasError: { control: "boolean" },
    disabled: { control: "boolean" },
    placeholder: { control: "text" },
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {
  args: {
    placeholder: "Enter your email",
  },
};

export const WithValue: Story = {
  args: {
    value: "hello@example.com",
  },
};

export const Error: Story = {
  args: {
    hasError: true,
    value: "invalid-email",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: "Cannot type here",
  },
};
