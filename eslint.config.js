import js from "@eslint/js";
import { defineConfig } from "eslint/config";
import astro from "eslint-plugin-astro";
import importX from "eslint-plugin-import-x";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import tseslint from "typescript-eslint";

const noEnum = {
  selector: "TSEnumDeclaration",
  message: "Use a union of strings, not an enum.",
};
const noScript = {
  selector: "JSXElement > JSXOpeningElement[name.name='script']",
  message: "No <script>: nothing ships to the browser.",
};
const noClientDirective = {
  selector: "JSXAttribute > JSXNamespacedName[namespace.name='client']",
  message: "No client: directive: nothing ships to the browser.",
};
const noSetHtml = {
  selector: "JSXAttribute[name.namespace.name='set'][name.name.name='html']",
  message: "No set:html: it can ship a script, and a page's HTML is its components'.",
};
const noDefineVars = {
  selector: "JSXAttribute[name.namespace.name='define'][name.name.name='vars']",
  message: "No define:vars: custom properties come from lume-tokens.",
};
const noRaw = {
  selector: "JSXAttribute[name.namespace.name='is'][name.name.name='raw']",
  message: "No is:raw: it can ship a script.",
};
const noHtmlElement = {
  selector: "JSXOpeningElement[name.name=/^[a-z]/]",
  message: "A page is made of layouts and components, not HTML elements.",
};
const noClass = {
  selector: "JSXAttribute[name.name=/^class(Name)?$/], JSXAttribute[name.namespace.name='class']",
  message: "A page has no class: its components hold them.",
};
const noParentImports = {
  group: ["..", "../*"],
  message: "Import across folders with @/ or @functions/.",
};

export default defineConfig(
  { ignores: ["dist", ".astro", ".wrangler"] },
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
  {
    files: ["**/*.ts"],
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
  },
  {
    files: ["**/*.astro"],
    languageOptions: {
      parserOptions: { project: true, tsconfigRootDir: import.meta.dirname },
    },
  },
  {
    files: ["**/*.{ts,astro}"],
    plugins: { "import-x": importX, "simple-import-sort": simpleImportSort },
    rules: {
      "@typescript-eslint/consistent-type-definitions": ["error", "type"],
      "@typescript-eslint/no-deprecated": "error",
      "@typescript-eslint/no-explicit-any": "error",
      "import-x/no-default-export": "error",
      "simple-import-sort/imports": ["error", { groups: [["^\\u0000", "^node:", "^@?\\w", "^"]] }],
      "simple-import-sort/exports": "error",
      "no-restricted-imports": ["error", { patterns: [noParentImports] }],
      "no-restricted-syntax": [
        "error",
        noEnum,
        noScript,
        noClientDirective,
        noSetHtml,
        noRaw,
        noDefineVars,
      ],
    },
  },
  {
    files: ["src/pages/**/*.astro"],
    rules: {
      "no-restricted-syntax": [
        "error",
        noEnum,
        noScript,
        noClientDirective,
        noSetHtml,
        noRaw,
        noDefineVars,
        noHtmlElement,
        noClass,
      ],
    },
  },
  {
    files: ["*.config.{js,ts}"],
    rules: { "import-x/no-default-export": "off" },
  },
);
