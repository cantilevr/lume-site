import { fileURLToPath } from "node:url";

import postcssGlobalData from "@csstools/postcss-global-data";
import postcssCustomMedia from "postcss-custom-media";

export default {
  plugins: [
    postcssGlobalData({
      files: [fileURLToPath(import.meta.resolve("@cantilevr/lume-tokens/tokens.css"))],
    }),
    postcssCustomMedia(),
  ],
};
