/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import DateTidbit from './DateTidbit';
import * as testData from '../../utils/test-data';

expect.extend(toHaveNoViolations);

describe('DateTidbit', () => {
	it('should apply the heading prop correctly', () => {
		render(
			<DateTidbit
				{...testData.event}
				date={testData.event.nextDate}
				heading={6}
			/>,
		);
		expect(
			screen.getByRole('heading', { level: 6 }),
		).toHaveTextContent(testData.event.title);
	});

	it('should render the title text', () => {
		render(
			<DateTidbit
				{...testData.event}
				date={testData.event.nextDate}
				heading={6}
			/>,
		);
		expect(
			screen.getByText(testData.event.title),
		).toBeInTheDocument();
	});

	it('should render the description text', () => {
		render(
			<DateTidbit
				{...testData.slide}
				heading={6}
			/>,
		);
		if (testData.slide.description) {
			expect(
				screen.getByText(testData.slide.description),
			).toBeInTheDocument();
		}
	});

	it('should render the title text with a link', () => {
		render(
			<DateTidbit
				{...testData.event}
				date={testData.event.nextDate}
				heading={6}
			/>,
		);
		const titleLink = screen.getByRole('link', {
			name: testData.event.title,
		});
		expect(titleLink).toBeInTheDocument();
		expect(titleLink).toHaveAttribute('href', testData.event.url);
	});

	it('should render the venue text with a link', () => {
		render(
			<DateTidbit
				{...testData.event}
				date={testData.event.nextDate}
				heading={6}
			/>,
		);
		const venueLink = screen.getByRole('link', {
			name: testData.event.venue?.title,
		});
		expect(venueLink).toBeInTheDocument();
		expect(venueLink).toHaveAttribute(
			'href',
			testData.event.venue?.url,
		);
	});

	it('should not have any testable a11y violations events', async () => {
		const { container } = render(
			<DateTidbit
				{...testData.event}
				date={testData.event.nextDate}
				heading={6}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});

	it('should not have any testable a11y violations default', async () => {
		const { container } = render(
			<DateTidbit
				{...testData.slide}
				heading={6}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
