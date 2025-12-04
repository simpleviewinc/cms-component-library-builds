import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { faUmbrellaBeach } from '@fortawesome/pro-solid-svg-icons';
import Bullet, { BulletProps } from './Bullet';

expect.extend(toHaveNoViolations);

describe('Bullet', () => {
	it('renders a bullet with icon marker', () => {
		// Arrange
		const options: BulletProps = {
			marker: {
				def: faUmbrellaBeach,
			},
		};
		const queryOptions = {
			hidden: true,
		};
		// Act
		render(
			<Bullet
				{...options}
				data-testid='bullet-icon'
			/>,
		);
		// Assert
		expect(
			screen.getByRole('img', queryOptions),
		).toBeInTheDocument();
	});
	it('renders a bullet with text marker', () => {
		// Arrange
		const options: BulletProps = {
			marker: '3',
		};

		// Act
		render(
			<Bullet
				{...options}
				data-testid='bullet-text'
			/>,
		);
		// Assert
		expect(screen.getByTestId('bullet-text')).toHaveTextContent(
			'3',
		);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<Bullet marker='3' />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
