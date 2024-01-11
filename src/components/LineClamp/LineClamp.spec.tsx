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
    render(<LineClamp data-testid='line-clamp'>{children}</LineClamp>);

    const lineClampElement = screen.getByTestId('line-clamp');
    expect(lineClampElement).toBeInTheDocument();
  });

  test('renders correct with custom props', () => {
    const children = 'Lorem ipsum';
    render(
      <LineClamp data-testid='line-clamp-custom-props' numLines={2} basedOn="letters" trailingSymbol="...Read More">
        {children}
      </LineClamp>
    );

    const lineClampElement = screen.getByTestId('line-clamp-custom-props');
    expect(lineClampElement).toBeInTheDocument();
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
