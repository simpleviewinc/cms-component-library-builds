import { renderHook } from '@testing-library/react';
import useBoundingClientRect from './useBoundingClientRect';

describe('useBoundingClientRect', () => {
	// test that it returns the correct bounding client rect
	it('should return the correct bounding client rect', () => {
		const div = document.createElement('div');
		div.getBoundingClientRect = jest.fn(() => {
			return {
				top: 100,
				left: 100,
				bottom: 200,
				right: 200,
				width: 100,
				height: 100,
			} as DOMRect;
		});

		let rect: DOMRect | null | undefined;
		renderHook(() => {
			rect = useBoundingClientRect({
				current: div,
			});
		});

		expect(rect?.top).toEqual(100);
		expect(rect?.left).toEqual(100);
		expect(rect?.bottom).toEqual(200);
		expect(rect?.right).toEqual(200);
		expect(rect?.width).toEqual(100);
		expect(rect?.height).toEqual(100);
	});
});
