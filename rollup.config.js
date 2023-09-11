import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import typescript from "@rollup/plugin-typescript";
import dts from "rollup-plugin-dts";
import terser from "@rollup/plugin-terser";
import peerDepsExternal from "rollup-plugin-peer-deps-external";
import babel from "@rollup/plugin-babel";
import autoprefixer from 'autoprefixer';
import postcss from 'rollup-plugin-postcss';

export default [
	{
		input: "src/index.tsx",
		output: [
			{
				file: "dist/cjs/index.js",
				format: "cjs",
				sourcemap: true,
				exports: "named",
				inlineDynamicImports: true,
			},
			{
				file: "dist/esm/index.js",
				format: "esm",
				sourcemap: true,
				exports: "named",
				inlineDynamicImports: true,
			},
		],
		plugins: [
			peerDepsExternal(),
			resolve(),
			babel({
				babelHelpers: "bundled",
				exclude: "node_modules/**",
				presets: ["@babel/env", "@babel/preset-react"],
				extensions: [".js", ".jsx", ".ts", ".tsx"],
			}),
			typescript({ tsconfig: "./tsconfig.json" }),
			postcss({
				plugins: [autoprefixer()],
				sourceMap: true,
				extract: false,
				autoModules: true,
				minimize: true,
			}),
			commonjs(),
			terser(),
		],
		external: ["react", "react-dom", "next", "@fortawesome/fontawesome-svg-core", "swiper"],
	},
	{
		input: "src/index.tsx",
		output: [{ file: "dist/types.d.ts", format: "es" }],
		plugins: [dts.default()],
	},
];