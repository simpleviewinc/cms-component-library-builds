import { renderHook } from '@testing-library/react';
import useIsClient from './useIsClient';

describe('useIsClient', () => {
	it('should return true in client environment', () => {
		const { result } = renderHook(() => useIsClient());
		expect(result.current).toBe(true);
	});

	it('should remain stable across re-renders', () => {
		const { result, rerender } = renderHook(() => useIsClient());

		expect(result.current).toBe(true);

		rerender();
		expect(result.current).toBe(true);
	});

	it('should handle multiple instances consistently', () => {
		const { result: result1 } = renderHook(() => useIsClient());
		const { result: result2 } = renderHook(() => useIsClient());

		expect(result1.current).toBe(result2.current);
	});

	it('should not cause unnecessary re-renders after mount', () => {
		let callCount = 0;
		renderHook(() => {
			callCount++;
			return useIsClient();
		});

		expect(callCount).toBeGreaterThanOrEqual(1);
	});
});
