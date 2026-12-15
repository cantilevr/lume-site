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
      { importFrom: ["node_modules/@cantilevr/lume-tokens/dist/tokens.css"] },
    ],
  },
};
