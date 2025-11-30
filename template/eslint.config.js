import eslint from "@eslint/js";
import eslintConfigPrettier from "eslint-config-prettier";
import perfectionist from "eslint-plugin-perfectionist";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,
  eslintConfigPrettier,
  {
    languageOptions: {
      globals: {
        ...globals.node,
      },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    plugins: {
      perfectionist,
    },
    rules: {
      "@typescript-eslint/restrict-template-expressions": "off",
      "perfectionist/sort-imports": "error",
      "perfectionist/sort-exports": "error",
      "perfectionist/sort-named-imports": "error",
      "perfectionist/sort-named-exports": "error",
    },
  },
  {
    ignores: ["dist/", "node_modules/", "*.js", "*.config.ts"],
  }
);
