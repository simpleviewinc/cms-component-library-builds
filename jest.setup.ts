/* eslint-disable global-require, @typescript-eslint/no-var-requires */

import '@testing-library/jest-dom/extend-expect';

jest.setTimeout(300000); // in milliseconds

// Required for tests using next/link
jest.mock('next/router', () => require('next-router-mock'));
jest.mock('next/dist/shared/lib/router-context', () => {
	const { createContext } = require('react');
	const router = require('next-router-mock').default;
	const RouterContext = createContext(router);
	return { RouterContext };
});
