import type { Meta, StoryObj } from "@storybook/react";
import { useState } from "react";

import { Button } from "./Button";
import { Drawer } from "./Drawer";

const meta: Meta<typeof Drawer> = {
  title: "Components/Drawer",
  component: Drawer,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Drawer>;

function DrawerDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Open Drawer</Button>
      <Drawer open={open} onClose={() => setOpen(false)} title="Shopping Cart">
        <div className="space-y-4">
          <p className="text-ink-muted">Your cart is empty.</p>
          <Button className="w-full" onClick={() => setOpen(false)}>
            Continue Shopping
          </Button>
        </div>
      </Drawer>
    </>
  );
}

export const Default: Story = {
  render: () => <DrawerDemo />,
};

export const LeftSide: Story = {
  render: () => {
    function LeftDrawerDemo() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Button variant="outline" onClick={() => setOpen(true)}>
            Open Left Drawer
          </Button>
          <Drawer open={open} onClose={() => setOpen(false)} title="Navigation" side="left">
            <nav className="space-y-2">
              <a href="#" className="block p-2 hover:bg-bg rounded-md text-ink">Home</a>
              <a href="#" className="block p-2 hover:bg-bg rounded-md text-ink">Shop</a>
              <a href="#" className="block p-2 hover:bg-bg rounded-md text-ink">About</a>
            </nav>
          </Drawer>
        </>
      );
    }
    return <LeftDrawerDemo />;
  },
};
