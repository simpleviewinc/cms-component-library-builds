import type { Config } from 'jest';

const config: Config = {
	testEnvironment: 'jest-environment-jsdom',

	/* Setup script to run before each test */
	setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],

	/* Don't ignore Swiper or it's dependencies, they need to be transformed */
	transformIgnorePatterns: [
		'/node_modules/(?!swiper|ssr-window|dom7|cheerio|lodash-es)',
	],

	/* Transform all files that aren't ignored by the above rule */
	transform: {
		'^.+\\.(ts|tsx|js)$': 'babel-jest',
	},

	/* Mock non-JS files */
	moduleNameMapper: {
		'^react-player$': '<rootDir>/__MOCKS__/react-player.tsx',
		'.+\\.(css|styl|less|sass|scss)$':
			'<rootDir>/node_modules/jest-css-modules',
		'.+\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
			'<rootDir>/__MOCKS__/file-mock.js',
	},
};

export default config;