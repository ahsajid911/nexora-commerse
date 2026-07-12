import type { Preview } from "@storybook/react";

import "../src/app.css";

const preview: Preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      config: {},
      options: {
        checks: { "color-contrast": { options: { noScroll: true } },
        },
        restoreScroll: true,
      },
    },
  },
};

export default preview;
