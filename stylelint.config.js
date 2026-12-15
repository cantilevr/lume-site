import { fileURLToPath } from "node:url";

export default {
  plugins: ["stylelint-declaration-strict-value", "stylelint-value-no-unknown-custom-properties"],
  overrides: [{ files: ["**/*.astro"], customSyntax: "postcss-html" }],
  rules: {
    "color-no-hex": true,
    "color-named": "never",
    "unit-allowed-list": [],
    "function-disallowed-list": [
      "/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix|light-dark)$/",
      "/^(calc|min|max|clamp)$/",
      "/gradient$/",
      "env",
    ],
    "declaration-property-value-disallowed-list": [
      {
        "/.*/": [
          "/var\\(\\s*--[^,)]+,/",
          "/(?<![-\\w])(thin|medium|thick)(?![-\\w])/i",
          "/(?<![-\\w])(Canvas|CanvasText|LinkText|VisitedText|ActiveText|ButtonFace|ButtonText|ButtonBorder|Field|FieldText|Highlight|HighlightText|SelectedItem|SelectedItemText|Mark|MarkText|GrayText|AccentColor|AccentColorText)(?![-\\w])/i",
        ],
      },
      {
        message:
          "Every value comes from lume-tokens: no fallback, no system colour, no keyword width.",
      },
    ],
    "property-disallowed-list": [
      ["/^--/"],
      { message: "Custom properties come from lume-tokens." },
    ],
    "scale-unlimited/declaration-strict-value": [
      ["font", "font-family", "font-size", "font-weight", "line-height", "letter-spacing"],
      { ignoreFunctions: false },
    ],
    "csstools/value-no-unknown-custom-properties": [
      true,
      { importFrom: [fileURLToPath(import.meta.resolve("@cantilevr/lume-tokens/tokens.css"))] },
    ],
  },
};
