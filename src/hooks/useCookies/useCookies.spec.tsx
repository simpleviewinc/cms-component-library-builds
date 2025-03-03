import { renderHook, act } from '@testing-library/react';
import useCookies from './useCookies';

describe('useCookies', () => {
	beforeEach(() => {
		// Clear all cookies before each test
		document.cookie.split(';').forEach((cookie) => {
			const equalPosition = cookie.indexOf('='); // cookie name preceeds equal sign
			const name =
				equalPosition > -1
					? cookie.slice(0, equalPosition)
					: cookie;
			document.cookie = `${name}=;max-age=0`;
		});
	});

	it('should get all cookies', () => {
		document.cookie = 'testCookie1=testValue1';
		document.cookie = 'testCookie2=testValue2';

		const { result } = renderHook(() => useCookies());
		const { getCookies } = result.current;

		expect(getCookies()).toEqual({
			testCookie1: 'testValue1',
			testCookie2: 'testValue2',
		});
	});

	it('should get a specific cookie', () => {
		document.cookie = 'testCookie=testValue';
    document.cookie = 'testCookie2=testValue2';

		const { result } = renderHook(() => useCookies());
		const { getCookie } = result.current;

		expect(getCookie('testCookie')).toBe('testValue');
	});

	it('should set a cookie', () => {
		const { result } = renderHook(() => useCookies());
		const { setCookie, getCookie } = result.current;

		act(() => {
			setCookie({
				name: 'testCookie',
				value: 'testValue-2',
				'max-age': 3600,
			});
		});

		expect(getCookie('testCookie')).toBe('testValue-2');
	});

	it('should remove a cookie', () => {
		document.cookie = 'testCookie=testValue';

		const { result } = renderHook(() => useCookies());
		const { removeCookie, getCookie } = result.current;

		act(() => {
			removeCookie('testCookie');
		});

		expect(getCookie('testCookie')).toBeUndefined();
	});
});
