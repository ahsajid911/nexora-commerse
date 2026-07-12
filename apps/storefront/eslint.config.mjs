import baseConfig from "@nexora/config/eslint";

export default [
  ...baseConfig,
  {
    ignores: ["next-env.d.ts", ".next/**"],
  },
];
