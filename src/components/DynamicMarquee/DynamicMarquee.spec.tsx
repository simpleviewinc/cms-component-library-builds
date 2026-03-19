/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import DynamicMarquee from './DynamicMarquee';
import * as testData from '../../utils/test-data';
import { createArgs as createPostcardArgs } from '../Postcard/Postcard.stories';
import { createArgs as createCoverArgs } from '../Cover/Cover.stories';

expect.extend(toHaveNoViolations);

const dataArr = [
	createPostcardArgs(testData.event),
	createPostcardArgs(testData.lodging),
	createPostcardArgs(testData.restaurant),
	createPostcardArgs(testData.blog),
	createPostcardArgs(testData.attraction),
	createPostcardArgs(testData.offer),
	createPostcardArgs(testData.slide),
];

describe('Dynamic Marquee', () => {
	it('should render the collection header', () => {
		render(
			<DynamicMarquee
				headingTitle='TestTitle'
				heading={4}
				slideHeading={5}
				headingLink={{
					to: {
						url: 'https://www.simpleviewinc.com',
					},
				}}
				featureSlide={createCoverArgs(testData.tour)}
				slides={dataArr}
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

	it('should render no more than 3 slides', () => {
		render(
			<DynamicMarquee
				headingTitle='TestTitle'
				heading={4}
				slideHeading={5}
				headingLink={{
					to: {
						url: 'https://www.simpleviewinc.com',
					},
				}}
				featureSlide={createCoverArgs(testData.tour)}
				slides={dataArr}
			/>,
		);

		expect(
			screen.queryAllByRole('heading', { level: 5 }),
		).toHaveLength(4);
	});

	it('should render no less than 3 slides', () => {
		render(
			<DynamicMarquee
				headingTitle='TestTitle'
				heading={4}
				slideHeading={6}
				headingLink={{
					to: {
						url: 'https://www.simpleviewinc.com',
					},
				}}
				featureSlide={createCoverArgs(testData.tour)}
				slides={[
					createPostcardArgs(testData.offer),
					createPostcardArgs(testData.slide),
				]}
				data-testid='test-dynamic-marquee'
			/>,
		);

		expect(
			screen.queryByTestId('test-dynamic-marquee'),
		).toBeFalsy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<DynamicMarquee
				headingTitle='TestTitle'
				heading={4}
				slideHeading={5}
				headingLink={{
					to: {
						url: 'https://www.simpleviewinc.com',
					},
				}}
				featureSlide={createCoverArgs(testData.tour)}
				slides={dataArr}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
