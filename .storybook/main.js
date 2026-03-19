/* eslint-disable no-param-reassign */

module.exports = {
    stories: [
        "../src/**/*.mdx",
        "../src/**/*.stories.@(js|jsx|ts|tsx)",
        "../src/components/**/*.stories.@(js|jsx|ts|tsx)"
    ],

    addons: [
        '@storybook/addon-links',
        "@storybook/addon-webpack5-compiler-babel",
        "@storybook/addon-docs"
    ],

    use: [
		{
			loader: 'babel-loader',
			options: {
				plugins: ['@babel/plugin-syntax-dynamic-import'],
			},
		},
	],

    framework: {
		name: '@storybook/react-webpack5',
		options: {},
	},

    docs: {},

    typescript: {
        reactDocgen: "react-docgen-typescript"
    },

    staticDirs: [
        '../src/stories/assets', '../src/styles'
    ]
};
