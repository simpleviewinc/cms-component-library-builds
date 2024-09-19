/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { act, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Rows from './Rows';
import * as testData from '../../utils/test-data';
import type { RowComponentType } from './types';

expect.extend(toHaveNoViolations);

// Mock the dynamic import
const createMockComponent = (testId: string) => {
	const MockComponent: React.FC = () => (
		<div data-testid={testId}>{`${testId} Component`}</div>
	);
	return MockComponent;
};

// Mock the dynamic imports
jest.mock('../Card', () => createMockComponent('card'));
jest.mock('../Cover', () => createMockComponent('cover'));
jest.mock('../Tidbit', () => createMockComponent('tidbit'));
jest.mock('../Tile', () => createMockComponent('tile'));
jest.mock('../IconTile', () => createMockComponent('icontile'));
jest.mock('../Postcard', () => createMockComponent('postcard'));
jest.mock('../ImageTidbit', () => createMockComponent('imagetidbit'));
// add/remove as needed

describe('Rows', () => {
	afterEach(() => {
		jest.clearAllMocks();
	});

	// test that the rowLInk get's properly added to the card
	it('should render row link, name and button', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		await act(async () => {
			render(
				<Rows
					dataArray={[
						testData.slide,
						{
							hasTripBuilder: true,
							...testData.accommodation,
						},
					]}
					listingsCategoryMap={testData.listingsCategoryMap}
					componentType='card'
					rowTitle='Row Title'
					rowButtonName='Row Title'
					rowLink={{
						to: {
							url: 'www.simpleviewinc.com',
							target: '_blank',
						},
					}}
					data-testid='test-rows'
				/>,
			);
		});

		const link = await screen.findByRole('link', {
			name: 'Row Title',
		});

		expect(link).toBeInTheDocument();
		expect(link).toHaveAttribute('href', 'www.simpleviewinc.com');
		expect(link.querySelector('svg')).toHaveClass(
			'fa-chevron-right',
		);
	});

	// test that each componentType renders, using a loop
	it('should render each componentType', async () => {
		const componentTypes: RowComponentType[] = [
			'card',
			'cover',
			'tidbit',
			'tile',
			'iconTile',
			'postcard',
			'imageTidbit',
		];
		componentTypes.forEach(async (componentType) => {
			const testDataID = `test-rows-${componentType as string}`;
			// eslint-disable-next-line testing-library/no-unnecessary-act
			await act(async () => {
				render(
					<Rows
						dataArray={[
							testData.slide,
							{
								hasTripBuilder: true,
								...testData.accommodation,
							},
						]}
						listingsCategoryMap={
							testData.listingsCategoryMap
						}
						componentType={
							componentType as RowComponentType
						}
						rowTitle='Row Title'
						rowLink={{
							to: {
								url: 'www.simpleviewinc.com',
								target: '_blank',
							},
						}}
						data-testid={testDataID}
					/>,
				);
			});

			// find by className
			const test = await screen.findByTestId(testDataID);
			expect(test).toHaveClass(componentType);
		});
	});

	it('should render row title and heading', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		const rowHeadingLevel = 3;
		const title = 'Row Title';
		render(
			<Rows
				dataArray={[
					testData.slide,
					{
						hasTripBuilder: true,
						...testData.accommodation,
					},
				]}
				listingsCategoryMap={testData.listingsCategoryMap}
				componentType='card'
				rowTitle={title}
				rowLink={{
					to: {
						url: 'www.simpleviewinc.com',
						target: '_blank',
					},
				}}
				rowHeading={rowHeadingLevel}
				data-testid='test-rows'
			/>,
		);

		// This is testing implicitly that the heading is rendered at the right level
		const heading = await screen.findByRole('heading', {
			level: rowHeadingLevel,
			name: title,
		});
		expect(heading).toBeInTheDocument();
	});

	it('should dynamically render a card', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		await act(async () => {
			render(
				<Rows
					dataArray={[
						testData.slide,
						{
							hasTripBuilder: true,
							...testData.accommodation,
						},
					]}
					listingsCategoryMap={testData.listingsCategoryMap}
					componentType='card'
					rowTitle='Row Title'
					rowLink={{
						to: {
							url: 'www.simpleviewinc.com',
							target: '_blank',
						},
					}}
					data-testid='test-rows'
				/>,
			);
		});

		const cards = await screen.findAllByTestId('card');
		const test = await screen.findByTestId('test-rows');
		expect(test).toHaveClass('card');
		expect(test).not.toHaveClass('cover');
		cards.forEach((card) => {
			expect(card).toBeInTheDocument();
		});
	});

	it('should not have any testable a11y violations', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		const awaittedContainer = await act(async () => {
			const { container } = render(
				<Rows
					dataArray={[testData.slide]}
					listingsCategoryMap={testData.listingsCategoryMap}
					componentType='card'
					title='Row Title'
					rowTitle='Row Title'
					rowLink={{
						to: {
							url: 'www.simpleviewinc.com',
							target: '_blank',
						},
					}}
				/>,
			);
			return container;
		});

		const results = await axe(awaittedContainer);
		expect(results).toHaveNoViolations();
	});
});
