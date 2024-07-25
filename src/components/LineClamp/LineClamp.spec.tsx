import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LineClamp from './LineClamp';

expect.extend(toHaveNoViolations);

jest.mock('react', () => ({
	...jest.requireActual('react'),
	useEffect: jest.fn(),
}));

describe('LineClamp', () => {
	test('should render with default props', () => {
		const children = 'Lorem ipsum';
		render(
			<LineClamp data-testid='line-clamp'>{children}</LineClamp>,
		);

		const lineClampElement = screen.getByTestId('line-clamp');
		expect(lineClampElement).toBeInTheDocument();
	});

	test('renders correct with custom props', () => {
		const children = 'Lorem ipsum';
		render(
			<LineClamp
				data-testid='line-clamp-custom-props'
				maxLine={2}
			>
				{children}
			</LineClamp>,
		);

		const lineClampElement = screen.getByTestId(
			'line-clamp-custom-props',
		);
		expect(lineClampElement).toBeInTheDocument();
	});

	test('renders correct -webkit-line-clamp number', () => {
		const children =
			"Extraordinary claims require extraordinary evidence vastness is bearable only through love quasar rich in mystery Vangelis dream of the mind's eye. Concept of the number one shores of the cosmic ocean the sky calls to us white dwarf Rig Veda hundreds of thousands";
		const numLines = 2;
		render(
			<LineClamp
				data-testid='line-clamp-num-lines'
				maxLine={numLines}
			>
				{children}
			</LineClamp>,
		);

		const lineClampElement = screen.getByTestId(
			'line-clamp-num-lines',
		);
		// TS doesn't recognize WebkitLineClamp and believes it should be webkitLineClamp, but that is not what is present in the CSSStyleDeclaration
		// eslint-disable-next-line
		// @ts-ignore
		expect(
			window
				.getComputedStyle(lineClampElement)
				.getPropertyValue('--line-clamp-max-line'),
		).toEqual(numLines.toString());
	});

	it('should render children', () => {
		const children = 'Lorem ipsum';
		render(<LineClamp>{children}</LineClamp>);

		expect(screen.getByText(children)).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const children = 'Lorem ipsum';

		const { container } = render(<LineClamp>{children}</LineClamp>);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
