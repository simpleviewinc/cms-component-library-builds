import { renderHook } from '@testing-library/react';
import useToggle from './useToggle';

describe('useToggle', () => {
	it('should return the correct initial state is true', () => {
		const { result } = renderHook(() => useToggle(true));

		expect(result.current[0]).toBe(true);
	});

	it('should return the correct initial state is false', () => {
		const { result } = renderHook(() => useToggle(false));

		expect(result.current[0]).toBe(false);
	});

	it('should toggle the state', () => {
		const { result } = renderHook(() => useToggle(true));
		const [state, toggle] = result.current;

		expect(state).toBe(true);

		renderHook(() => toggle());

		expect(result.current[0]).toBe(false);
	});
});
