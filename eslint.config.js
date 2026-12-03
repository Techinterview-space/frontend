const js = require("@eslint/js");
const angular = require("@angular-eslint/eslint-plugin");
const template = require("@angular-eslint/eslint-plugin-template");
const templateParser = require("@angular-eslint/template-parser");
const typescript = require("@typescript-eslint/eslint-plugin");
const { defineConfig } = require("eslint/config");

module.exports = defineConfig([
  { ignores: ["projects/**/*"] },
  {
    files: ["**/*.ts"],
    extends: [js.configs.recommended, ...typescript.configs["flat/recommended"]],
    plugins: { "@angular-eslint": angular },
    rules: {
      "@typescript-eslint/ban-ts-comment": "off",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-explicit-any": "off",
      "@typescript-eslint/no-unsafe-function-type": "off",
      "@typescript-eslint/no-unused-expressions": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
      "@typescript-eslint/no-wrapper-object-types": "off",
      "@angular-eslint/contextual-lifecycle": "error",
      "@angular-eslint/no-empty-lifecycle-method": "warn",
      "@angular-eslint/no-input-rename": "error",
      "@angular-eslint/no-inputs-metadata-property": "error",
      "@angular-eslint/no-output-native": "error",
      "@angular-eslint/no-output-on-prefix": "error",
      "@angular-eslint/no-output-rename": "error",
      "@angular-eslint/no-outputs-metadata-property": "error",
      "@angular-eslint/use-lifecycle-interface": "warn",
      "@angular-eslint/use-pipe-transform-interface": "error",
      "@angular-eslint/directive-selector": [
        "error",
        { type: "attribute", prefix: "app", style: "camelCase" },
      ],
      "@angular-eslint/component-selector": [
        "error",
        { type: "element", prefix: "app", style: "kebab-case" },
      ],
    },
  },
  {
    files: ["**/*.html"],
    languageOptions: { parser: templateParser },
    plugins: { "@angular-eslint/template": template },
    rules: {
      "@angular-eslint/template/banana-in-box": "error",
      "@angular-eslint/template/eqeqeq": "warn",
      "@angular-eslint/template/no-negated-async": "error",
    },
  },
]);
