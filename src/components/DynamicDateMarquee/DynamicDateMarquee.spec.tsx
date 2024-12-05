/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import DynamicDateMarquee from './DynamicDateMarquee';
import * as testData from '../../utils/test-data';

expect.extend(toHaveNoViolations);

const eventsDataArr = [
	testData.event,
	{ ...testData.event, recid: 101 },
	{ ...testData.event, recid: 102 },
	{ ...testData.event, recid: 103 },
	{ ...testData.event, recid: 104 },
	{ ...testData.event, recid: 105 },
	{ ...testData.slide, recid: 106 },
];

describe('Dynamic Date Marquee', () => {
	it('should render the collection header', () => {
		render(
			<DynamicDateMarquee
				headingTitle='TestTitle'
				heading={4}
				slideHeading={5}
				headingLink={{
					to: {
						url: 'https://www.simpleviewinc.com',
					},
				}}
				data={eventsDataArr}
				listingsCategoryMap={testData.listingsCategoryMap}
			/>,
		);

		expect(
			screen.getByRole('heading', { level: 4 }),
		).toHaveTextContent('TestTitle');

		expect(
			screen.getByRole('link', {
				name: 'View All',
			}),
		).toHaveAttribute('href', 'https://www.simpleviewinc.com');
	});

	it('should render no more than 5 slides', () => {
		render(
			<DynamicDateMarquee
				headingTitle='TestTitle'
				heading={4}
				slideHeading={6}
				headingLink={{
					to: {
						url: 'https://www.simpleviewinc.com',
					},
				}}
				data={eventsDataArr}
				listingsCategoryMap={
					testData.listingsCategoryMap
				}
			/>,
		);

		expect(
			screen.queryAllByRole('heading', { level: 6 }),
		).toHaveLength(5);
	});

	it('should render no less than 5 slides', () => {
		render(
			<DynamicDateMarquee
				headingTitle='TestTitle'
				heading={4}
				slideHeading={6}
				headingLink={{
					to: {
						url: 'https://www.simpleviewinc.com',
					},
				}}
				data={[
					testData.event,
					testData.event,
					testData.event,
				]}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-date-marquee'
			/>,
		);

		expect(screen.queryByTestId('test-date-marquee')).toBeFalsy();
	});

	it('renders only the event data', () => {
		render(
			<DynamicDateMarquee
				data={[
					testData.slide,
					testData.accommodation,
					testData.event,
					testData.event,
					testData.event,
					testData.event,
					testData.event,
				]}
				slideHeading={6}
				listingsCategoryMap={testData.listingsCategoryMap}
			/>,
		);

		expect(
			screen.queryAllByRole('heading', { level: 6 }),
		).toHaveLength(5);
	});

	it('does not render when no event data passed', () => {
		render(
			<DynamicDateMarquee
				data={[testData.slide, testData.accommodation]}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-date-marquee'
			/>,
		);
		expect(screen.queryByTestId('test-date-marquee')).toBeFalsy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<DynamicDateMarquee
				headingTitle='TestTitle'
				heading={4}
				slideHeading={5}
				headingLink={{
					to: {
						url: 'https://www.simpleviewinc.com',
					},
				}}
				data={eventsDataArr}
				listingsCategoryMap={testData.listingsCategoryMap}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
