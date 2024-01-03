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

	framework: {
		name: '@storybook/react-webpack5',
		options: {},
	},

	// Mock next/link
	webpackFinal: async (config) => {
		config.resolve.alias = {
			...config.resolve.alias,
			'next/router': 'next-router-mock',
		};
		return config;
	},

	docs: {
		autodocs: true,
	},
};
