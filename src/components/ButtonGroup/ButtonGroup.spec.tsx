/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import ButtonGroup from './ButtonGroup';

expect.extend(toHaveNoViolations);

describe('ButtonGroup', () => {
	// check that children are rendered
	it('should render children', () => {
		// Arrange
		const children = 'Hello World';
		// Act
		render(<ButtonGroup>{children}</ButtonGroup>);
		// Assert
		expect(screen.getByText(children)).toBeInTheDocument();
	});

	// check that the aria-label is applied
	it('should apply the aria-label prop', () => {
		// Arrange
		const ariaLabel = 'test';
		// Act
		render(<ButtonGroup aria-label={ariaLabel} />);
		// Assert
		expect(screen.getByRole('group')).toHaveAttribute(
			'aria-label',
			ariaLabel,
		);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<ButtonGroup />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
