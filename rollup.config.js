import { nodeResolve } from "@rollup/plugin-node-resolve";
import { babel } from "@rollup/plugin-babel";
import commonjs from "@rollup/plugin-commonjs";
import postcss from "rollup-plugin-postcss";

export default {
  input: "src/index.js",
  output: {
    file: "dist/index.js",
    format: "esm",
    sourcemap: true,
  },
  plugins: [
    nodeResolve({
      extensions: [".js", ".jsx"], // Add .jsx here
    }),
    commonjs({
      include: /node_modules/,
      extensions: [".js", ".jsx"], // Add .jsx here
    }),
    babel({
      babelHelpers: "bundled",
      presets: [
        ["@babel/preset-react", { runtime: "automatic" }],
        "@babel/preset-env",
      ],
      extensions: [".js", ".jsx"], // Add .jsx here
    }),
    postcss({
      modules: true,
      extract: true,
    }),
  ],
  external: ["react", "react-dom"],
};
