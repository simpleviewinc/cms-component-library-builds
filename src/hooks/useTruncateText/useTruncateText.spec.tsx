import { render, renderHook, screen } from '@testing-library/react';
import React from 'react';
import useTruncateText from './useTruncateText';

jest.mock('use-resize-observer', () => jest.fn().mockReturnValue({ width: 1000 }));

describe('useTruncateText', () => {
	it('should return the truncated text', () => {
		const text = 'Hello World';
		const { result } = renderHook(() =>
			useTruncateText(text, { limit: 5 }),
		);

		expect(result.current.truncatedText).toBe('Hello ...');
	});

	it('should return the original text if the limit is not exceeded', () => {
		const text = 'Hello World';
		const { result } = renderHook(() =>
			useTruncateText(text, { limit: 20 }),
		);

		expect(result.current.truncatedText).toBe(text);
	});

	// test with useEllipsis = false
	it('should return the truncated text without ellipsis', () => {
		const text = 'Hello World';
		const { result } = renderHook(() =>
			useTruncateText(text, { limit: 5, useEllipsis: false }),
		);

		expect(result.current.truncatedText).toBe('Hello');
	});

	// test where text is html
	it('should return the truncated text with HTML', () => {
		const text = '<p>Hello World</p>';
		const { result } = renderHook(() =>
			useTruncateText(text, { limit: 5 }),
		);

		expect(result.current.truncatedText).toBe('Hello ...');
	});

	// test with preserverHTML = true
	it('should return the truncated text with HTML preserved', () => {
		const text = '<p>Hello World</p>';
		const { result } = renderHook(() =>
			useTruncateText(text, { limit: 5, preserveHTML: true }),
		);

		expect(result.current.truncatedText).toBe('<p>Hello</p>');
	});

	// test where a Test component is made with a ref on it's root node is passed to the hook
	it('', async () => {
		const Test: React.FC = (props: React.HTMLAttributes<HTMLElement>) => {
			const { truncatedText, ref } = useTruncateText('Hello World Test', {
				limit: [
					{ limit: 5, breakpoint: 0 },
					{ limit: 10, breakpoint: 400 },
					{ limit: 20, breakpoint: 800 },
				]
			});

			return <div ref={ref} {...props}>{truncatedText}</div>;
		};

		render(<Test data-testid="test"/>);

		const TestNode = screen.getByTestId('test');
		expect(TestNode.textContent).toBe('Hello World Test');
	});
});
