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
jest.mock('next/dynamic', () => ({
  __esModule: true,
  default: (...props: any[]) => {
    const dynamicModule = jest.requireActual('next/dynamic');
    const dynamicActualComp = dynamicModule.default;
    const RequiredComponent = dynamicActualComp(props[0]);
    // eslint-disable-next-line
    RequiredComponent.preload ? RequiredComponent.preload() : RequiredComponent.render.preload();
    return RequiredComponent;
  }
}));