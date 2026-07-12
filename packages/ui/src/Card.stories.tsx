import type { Meta, StoryObj } from "@storybook/react";

import { Card, CardContent } from "./Card";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  render: () => (
    <Card>
      <CardContent>
        <h3 className="text-lg font-display font-semibold text-ink">Product Name</h3>
        <p className="text-ink-muted mt-1">£499</p>
      </CardContent>
    </Card>
  ),
};

export const WithImage: Story = {
  render: () => (
    <Card>
      <div className="aspect-[4/3] bg-bg flex items-center justify-center">
        <span className="text-ink-muted text-sm">Product Image</span>
      </div>
      <CardContent>
        <h3 className="text-lg font-display font-semibold text-ink">Modern Sofa</h3>
        <p className="text-ink-muted mt-1">£1,299</p>
      </CardContent>
    </Card>
  ),
};
