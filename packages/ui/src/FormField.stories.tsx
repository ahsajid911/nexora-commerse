import type { Meta, StoryObj } from "@storybook/react";

import { FormField } from "./FormField";
import { Input } from "./Input";

const meta: Meta<typeof FormField> = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof FormField>;

export const Default: Story = {
  args: {
    label: "Email Address",
    name: "email",
  },
  render: (args) => (
    <FormField {...args}>
      <Input id={args.name} placeholder="you@example.com" />
    </FormField>
  ),
};

export const Required: Story = {
  args: {
    label: "Full Name",
    name: "name",
    required: true,
  },
  render: (args) => (
    <FormField {...args}>
      <Input id={args.name} />
    </FormField>
  ),
};

export const WithError: Story = {
  args: {
    label: "Email Address",
    name: "email",
    error: "Please enter a valid email address",
  },
  render: (args) => (
    <FormField {...args}>
      <Input id={args.name} hasError value="invalid" />
    </FormField>
  ),
};

export const WithHelper: Story = {
  args: {
    label: "Password",
    name: "password",
    helperText: "Must be at least 8 characters",
  },
  render: (args) => (
    <FormField {...args}>
      <Input id={args.name} type="password" />
    </FormField>
  ),
};

export const Disabled: Story = {
  args: {
    label: "Username",
    name: "username",
    disabled: true,
  },
  render: (args) => (
    <FormField {...args}>
      <Input id={args.name} disabled value="johndoe" />
    </FormField>
  ),
};
