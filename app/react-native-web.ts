// React Native on the web, for pages built with jeff-ui-native (the player
// guide first; jeff-ui moves to React Native page by page). `react-native`
// resolves to react-native-web, and `.web.*` files win over their native twins
// (react-native-svg ships its web build that way). Shared by every Vite config
// and Vitest, so pages and their specs run the same code.

import { fileURLToPath } from "node:url";

const WEB_EXTENSIONS = [".web.tsx", ".web.ts", ".web.jsx", ".web.js"];
const EXTENSIONS = [".mjs", ".js", ".mts", ".ts", ".jsx", ".tsx", ".json"];

export const reactNativeWeb = {
  resolve: {
    alias: [
      { find: /^react-native$/, replacement: "react-native-web" },
      // react-native-svg's web build looks images up in React Native's asset registry;
      // on the web that registry is react-native-web's.
      {
        find: /^@react-native\/assets-registry\/registry$/,
        replacement: "react-native-web/dist/modules/AssetRegistry",
      },
      // react-native-svg 15.16's Android touch-sound module needs TurboModuleRegistry,
      // which react-native-web lacks; the web never plays it, so a no-op stands in.
      {
        find: /^\.\.\/fabric\/NativeSvgSoundModule(\.js)?$/,
        replacement: fileURLToPath(new URL("./stubs/svg-sound-module.ts", import.meta.url)),
      },
    ],
    extensions: [...WEB_EXTENSIONS, ...EXTENSIONS],
  },
  define: {
    // React Native libraries read these globals; the web build has neither.
    __DEV__: JSON.stringify(process.env.NODE_ENV !== "production"),
    global: "globalThis",
  },
};
