/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import DateTidbit from './DateTidbit';

expect.extend(toHaveNoViolations);

describe('DateTidbit', () => {
	it('should apply the heading prop correctly', () => {
		render(
			<DateTidbit
				heading={6}
				title='TestHeading'
			/>,
		);
		expect(
			screen.getByRole('heading', { level: 6 }),
		).toHaveTextContent('TestHeading');
	});

	it('should render the title text', () => {
		render(<DateTidbit title='Title' />);
		expect(screen.getByText('Title')).toBeInTheDocument();
	});

	it('should render the description text', () => {
		render(<DateTidbit description='Description' />);
		expect(screen.getByText('Description')).toBeInTheDocument();
	});

	it('should render the title text with a link', () => {
		render(
			<DateTidbit
				title='Title'
				link={{ url: 'https://simpleviewinc.com' }}
			/>,
		);
		expect(screen.getByText('Title')).toBeInTheDocument();
	});

	it('should render the description text with a link', () => {
		render(
			<DateTidbit
				description='Description'
				link={{ url: 'https://simpleviewinc.com' }}
			/>,
		);
		expect(screen.getByText('Description')).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<DateTidbit
				title='Title'
				description='Description'
				date='2020-01-01T00:00:00.000Z'
				startDate='2020-01-01T00:00:00.000Z'
				endDate='2020-01-01T00:00:00.000Z'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(<DateTidbit />);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
