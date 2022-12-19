import type { Config } from 'jest';

const config: Config = {
	setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
	testEnvironment: 'jest-environment-jsdom',
	moduleNameMapper: {
		'.+\\.(css|styl|less|sass|scss)$':
			'<rootDir>/node_modules/jest-css-modules',
		'.+\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
			'<rootDir>/__MOCKS__/file-mock.js',
	},
};

export default config;
