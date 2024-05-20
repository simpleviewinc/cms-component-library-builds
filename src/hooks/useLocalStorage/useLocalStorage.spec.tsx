import { renderHook, act } from '@testing-library/react';
import useLocalStorage from './useLocalStorage';

describe('useLocalStorage', () => {
	beforeEach(() => {
		Storage.prototype.getItem = jest.fn();
		Storage.prototype.setItem = jest.fn();
	});

	afterEach(() => {
		jest.clearAllMocks();
	});

	it('should load default value if localStorage is empty', () => {
		(Storage.prototype.getItem as jest.Mock).mockReturnValue(null);
		const { result } = renderHook(() =>
			useLocalStorage({
				key: 'testKey',
				defaultValue: 'default',
			}),
		);

		expect(result.current[0]).toBe('default');
	});

	it('should load stored value from localStorage', () => {
		(Storage.prototype.getItem as jest.Mock).mockReturnValue(
			JSON.stringify('storedValue'),
		);

		const { result } = renderHook(() =>
			useLocalStorage({
				key: 'testKey',
				defaultValue: 'default',
			}),
		);

		expect(result.current[0]).toBe('storedValue');
	});

	it('should update localStorage when state changes', () => {
		const { result } = renderHook(() =>
			useLocalStorage({
				key: 'testKey',
				defaultValue: 'default',
			}),
		);

		act(() => {
			result.current[1]('newValue');
		});

		expect(Storage.prototype.setItem).toHaveBeenCalledWith(
			'testKey',
			JSON.stringify('newValue'),
		);
		expect(result.current[0]).toBe('newValue');
	});

	it('should handle storage event and update state', () => {
		const { result } = renderHook(() =>
			useLocalStorage({
				key: 'testKey',
				defaultValue: 'default',
			}),
		);

		act(() => {
			window.dispatchEvent(
				new StorageEvent('storage', {
					key: 'testKey',
					newValue: JSON.stringify('eventValue'),
				}),
			);
		});

		expect(result.current[0]).toBe('eventValue');
	});
});
