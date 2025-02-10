/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import DynamicMosaic from './DynamicMosaic';
import * as testData from '../../utils/test-data';

expect.extend(toHaveNoViolations);

const dataArr = [
	testData.event,
	testData.accommodation,
	testData.restaurant,
	testData.blog,
	testData.attraction,
	testData.offer,
	testData.slide,
];

describe('Dynamic Mosaic', () => {
	it('should render the collection header', () => {
		render(
			<DynamicMosaic
				headingTitle='TestTitle'
				heading={4}
				slideHeading={5}
				headingLink={{
					to: {
						url: 'https://www.simpleviewinc.com',
					},
				}}
				data={dataArr}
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

	it('should render no more than 4 slides', () => {
		render(
			<DynamicMosaic
				headingTitle='TestTitle'
				heading={4}
				slideHeading={6}
				headingLink={{
					to: {
						url: 'https://www.simpleviewinc.com',
					},
				}}
				data={dataArr}
				listingsCategoryMap={testData.listingsCategoryMap}
			/>,
		);

		expect(
			screen.queryAllByRole('heading', { level: 6 }),
		).toHaveLength(4);
	});

	it('should render 4 slides', () => {
		render(
			<DynamicMosaic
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
					testData.accommodation,
					testData.restaurant,
					testData.blog,
				]}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-date-mosaic'
			/>,
		);

		expect(
			screen.queryAllByRole('heading', { level: 6 }),
		).toHaveLength(4);
	});

	it('should render 3 slides', () => {
		render(
			<DynamicMosaic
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
					testData.accommodation,
					testData.restaurant,
				]}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-date-mosaic'
			/>,
		);

		expect(
			screen.queryAllByRole('heading', { level: 6 }),
		).toHaveLength(3);
	});

	it('should render no less than 3 slides', () => {
		render(
			<DynamicMosaic
				headingTitle='TestTitle'
				heading={4}
				slideHeading={6}
				headingLink={{
					to: {
						url: 'https://www.simpleviewinc.com',
					},
				}}
				data={[testData.event, testData.event]}
				listingsCategoryMap={testData.listingsCategoryMap}
				data-testid='test-date-mosaic'
			/>,
		);

		expect(screen.queryByTestId('test-date-mosaic')).toBeFalsy();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<DynamicMosaic
				headingTitle='TestTitle'
				heading={4}
				slideHeading={5}
				headingLink={{
					to: {
						url: 'https://www.simpleviewinc.com',
					},
				}}
				data={dataArr}
				listingsCategoryMap={testData.listingsCategoryMap}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
