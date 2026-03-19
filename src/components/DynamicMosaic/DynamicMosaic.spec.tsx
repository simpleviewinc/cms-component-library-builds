/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import DynamicMosaic from './DynamicMosaic';
import { createArgs as createCoverArgs } from '../Cover/Cover.stories';
import * as testData from '../../utils/test-data';

expect.extend(toHaveNoViolations);

const dataArr = [
	createCoverArgs(testData.event),
	createCoverArgs(testData.lodging),
	createCoverArgs(testData.blog),
	createCoverArgs(testData.attraction),
	createCoverArgs(testData.offer),
	createCoverArgs(testData.slide),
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
				slides={dataArr}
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
				slides={[
					createCoverArgs(testData.event),
					createCoverArgs(testData.lodging),
					createCoverArgs(testData.restaurant),
					createCoverArgs(testData.blog),
				]}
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
				slides={[
					createCoverArgs(testData.event),
					createCoverArgs(testData.lodging),
					createCoverArgs(testData.restaurant),
				]}
				data-testid='test-dynamic-mosaic'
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
				slides={[
					createCoverArgs(testData.event),
					createCoverArgs(testData.lodging),
				]}
				data-testid='test-dynamic-mosaic'
			/>,
		);

		expect(screen.queryByTestId('test-dynamic-mosaic')).toBeFalsy();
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
				slides={dataArr}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
