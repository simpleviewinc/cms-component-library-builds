/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import AmenityLabel from './AmenityLabel';

expect.extend(toHaveNoViolations);

describe('AmenityLabel', () => {
	it('should display the title', () => {
		const title = 'amenity-label-title';

		render(<AmenityLabel title={title} />);
		expect(screen.getByText(title)).toBeInTheDocument();
	});

	it('should display an icon if provided', () => {
		render(
			<AmenityLabel
				data-testid='amenity-label-with-icon'
				title='with-icon'
				icon={{
					name: 'paw',
					appearance: 'solid',
				}}
			/>,
		);

		expect(
			screen.getByTestId('amenity-label-with-icon'),
		).toContainHTML('svg');
	});

	it('should display a custom label if provided', () => {
		render(
			<AmenityLabel
				title='with-custom-label'
				aria-label='custom-label'
			/>,
		);

		expect(screen.getByText('custom-label')).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<AmenityLabel
				title='title'
				icon={{
					name: 'paw',
					appearance: 'solid',
				}}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
