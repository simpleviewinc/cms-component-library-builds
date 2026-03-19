/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import DynamicDateMarquee from './DynamicDateMarquee';
import { createArgs as createCoverArgs } from '../Cover/Cover.stories';
import * as testData from '../../utils/test-data';

expect.extend(toHaveNoViolations);

const eventsDataArr = [
	{
		title: testData.event.title,
		link: testData.event.link,
		date: testData.event.nextDate,
		venue: testData.event.venue,
		category: testData.event.cat,
		id: '101',
	},
	{
		title: testData.event.title,
		link: testData.event.link,
		date: testData.event.nextDate,
		venue: testData.event.venue,
		category: testData.event.cat,
		id: '102',
	},
	{
		title: testData.event.title,
		link: testData.event.link,
		date: testData.event.nextDate,
		venue: testData.event.venue,
		category: testData.event.cat,
		id: '103',
	},
	{
		title: testData.event.title,
		link: testData.event.link,
		date: testData.event.nextDate,
		venue: testData.event.venue,
		category: testData.event.cat,
		id: '104',
	},
	{
		title: testData.event.title,
		link: testData.event.link,
		date: testData.event.nextDate,
		venue: testData.event.venue,
		category: testData.event.cat,
		id: '105',
	},
	{
		title: testData.event.title,
		link: testData.event.link,
		date: testData.event.nextDate,
		venue: testData.event.venue,
		category: testData.event.cat,
		id: '106',
	},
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
				featureSlide={createCoverArgs(testData.slide)}
				slides={eventsDataArr}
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
				featureSlide={createCoverArgs(testData.slide)}
				slides={eventsDataArr}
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
				featureSlide={createCoverArgs(testData.slide)}
				slides={eventsDataArr.slice(0, 2)}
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
				featureSlide={createCoverArgs(testData.slide)}
				slides={eventsDataArr}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
