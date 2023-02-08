import { render, screen } from '@testing-library/react';
import React, { useRef } from 'react';
import useOnClickOutside from './useOnClickOutside';

describe('useOnClickOutside', () => {
	it('should call the callback when the user clicks outside the ref', () => {
		const callback = jest.fn();
		const Test = () => {
			const ref = useRef<HTMLDivElement>(null);
			useOnClickOutside(ref, callback);

			return (
				<div>
					<div
						ref={ref}
						data-testid='inside'
					>
						Hello World
					</div>
					<div data-testid='outside' />
				</div>
			);
		};

		render(<Test />);

		const outside = screen.getByTestId('outside');
		outside?.dispatchEvent(
			new Event('click', {
				bubbles: true,
				cancelable: true,
			}),
		);

		expect(callback).toHaveBeenCalled();
	});

	it('should not call the callback when the user clicks inside the ref', () => {
		const callback = jest.fn();
		const Test = () => {
			const ref = useRef<HTMLDivElement>(null);
			useOnClickOutside(ref, callback);

			return (
				<div>
					<div
						ref={ref}
						data-testid='inside'
					>
						Hello World
					</div>
					<div data-testid='outside' />
				</div>
			);
		};

		render(<Test />);

		const inside = screen.getByTestId('inside');
		inside?.dispatchEvent(
			new Event('click', {
				bubbles: true,
				cancelable: true,
			}),
		);

		expect(callback).not.toHaveBeenCalled();
	});
});
