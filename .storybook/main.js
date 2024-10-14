/* eslint-disable no-param-reassign */

module.exports = {
	stories: [
		'../src/**/*.stories.mdx',
		'../src/**/*.stories.@(js|jsx|ts|tsx)',
		'../src/components/**/*.stories.@(js|jsx|ts|tsx)',
	],

	addons: [
		'@storybook/addon-links',
		'@storybook/addon-essentials',
		'@storybook/addon-interactions',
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

	docs: {
		autodocs: true,
	},
};
