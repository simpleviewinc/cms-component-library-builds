import { render, renderHook, screen } from '@testing-library/react';
import React, { useRef } from 'react';
import { act } from 'react-dom/test-utils';
// import ReactDOM from 'react-dom';

import useTruncateText from './useTruncateText';

describe('useTruncateText', () => {
	it('should return the truncated text', () => {
		const text = 'Hello World';
		const { result } = renderHook(() =>
			useTruncateText(text, { limit: 5 }),
		);

		expect(result.current).toBe('Hello ...');
	});

	it('should return the original text if the limit is not exceeded', () => {
		const text = 'Hello World';
		const { result } = renderHook(() =>
			useTruncateText(text, { limit: 20 }),
		);

		expect(result.current).toBe(text);
	});

	// test with useEllipsis = false
	it('should return the truncated text without ellipsis', () => {
		const text = 'Hello World';
		const { result } = renderHook(() =>
			useTruncateText(text, { limit: 5, useEllipsis: false }),
		);

		expect(result.current).toBe('Hello');
	});

	// test where text is html
	it('should return the truncated text with HTML', () => {
		const text = '<p>Hello World</p>';
		const { result } = renderHook(() =>
			useTruncateText(text, { limit: 5 }),
		);

		expect(result.current).toBe('Hello ...');
	});

	// test with preserverHTML = true
	it('should return the truncated text with HTML preserved', () => {
		const text = '<p>Hello World</p>';
		const { result } = renderHook(() =>
			useTruncateText(text, { limit: 5, preserveHTML: true }),
		);

		expect(result.current).toBe('<p>Hello</p>');
	});

	// let container: Node | null;

	// beforeEach(() => {
	// 	container = document.createElement('div');
	// 	document.body.appendChild(container);
	// });

	// afterEach(() => {
	// 	document.body.removeChild(container);
	// 	container = null;
	// });

	// test where a Test component is made with a ref on it's root node is passed to the hook
	it('', async () => {
		const Test: React.FC = (props: React.HTMLAttributes<HTMLElement>) => {
			const ref = useRef<HTMLDivElement>(null);
			const text = useTruncateText('Hello World Test', {
				limit: [
					{ limit: 5, breakpoint: 0 },
					{ limit: 10, breakpoint: 400 },
					{ limit: 20, breakpoint: 800 },
				],
				ref
			});

			return <div ref={ref} style={{ width: '30px !important' }} {...props}>{text}</div>;
		};

		// eslint-disable-next-line testing-library/no-unnecessary-act
		act(() => {
			render(<Test data-testid="test"/>);
		});

		const TestNode = screen.getByTestId('test');
		expect(TestNode.textContent).toBe('Hello ...');
	});

	// test with with limit as array of Breakpoints and ref as React.RefObject<HTMLElement>
	it('should return the truncated text with limit as array of Breakpoints and ref as React.RefObject<HTMLElement>', () => {
		const text = 'Hello World Test';
		const { result } = renderHook(() => {
			const div = document.createElement('div');
			div.style.width = '30px !important';
			return useTruncateText(text, {
				limit: [
					{ limit: 5, breakpoint: 0 },
					{ limit: 10, breakpoint: 400 },
					{ limit: 20, breakpoint: 800 },
				],
				ref: { current: div },
			});
		});

		expect(result.current).toBe('Hello ...');
	});
});
