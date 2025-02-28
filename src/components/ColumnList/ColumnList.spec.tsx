/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { act, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import ColumnList from './ColumnList';
import * as testData from '../../utils/test-data';
import type { ColumnListComponentType } from './types';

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

describe('Column List', () => {
	afterEach(() => {
		jest.clearAllMocks();
	});

	it('should render column-list link, name and button', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		await act(async () => {
			render(
				<ColumnList
					dataArray={[
						testData.slide,
						{
							hasTripBuilder: true,
							...testData.accommodation,
						},
					]}
					listingsCategoryMap={testData.listingsCategoryMap}
					componentType='card'
					columnListTitle='Column List Title'
					columnListButtonName='Column List Title'
					columnListLink={{
						to: {
							url: 'www.simpleviewinc.com',
							target: '_blank',
						},
					}}
					data-testid='test-column-lists'
				/>,
			);
		});

		const link = await screen.findByRole('link', {
			name: 'Column List Title',
		});

		expect(link).toBeInTheDocument();
		expect(link).toHaveAttribute('href', 'www.simpleviewinc.com');
		expect(link.querySelector('svg')).toHaveClass(
			'fa-chevron-right',
		);
	});

	it('should render each componentType', async () => {
		const componentTypes: ColumnListComponentType[] = [
			'card',
			'cover',
			'tidbit',
			'tile',
			'iconTile',
			'postcard',
			'imageTidbit',
		];
		componentTypes.forEach(async (componentType) => {
			const testDataID = `test-column-lists-${
				componentType as string
			}`;
			// eslint-disable-next-line testing-library/no-unnecessary-act
			await act(async () => {
				render(
					<ColumnList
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
							componentType as ColumnListComponentType
						}
						columnListTitle='Column List Title'
						columnListLink={{
							to: {
								url: 'www.simpleviewinc.com',
								target: '_blank',
							},
						}}
						data-testid={testDataID}
					/>,
				);
			});

			const test = await screen.findByTestId(testDataID);
			expect(test).toHaveClass(componentType);
		});
	});

	it('should render column-list title and heading', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		const columnListHeadingLevel = 3;
		const title = 'Column List Title';
		render(
			<ColumnList
				dataArray={[
					testData.slide,
					{
						hasTripBuilder: true,
						...testData.accommodation,
					},
				]}
				listingsCategoryMap={testData.listingsCategoryMap}
				componentType='card'
				columnListTitle={title}
				columnListLink={{
					to: {
						url: 'www.simpleviewinc.com',
						target: '_blank',
					},
				}}
				columnListHeading={columnListHeadingLevel}
				data-testid='test-column-lists'
			/>,
		);

		// This is testing implicitly that the heading is rendered at the right level
		const heading = await screen.findByRole('heading', {
			level: columnListHeadingLevel,
			name: title,
		});
		expect(heading).toBeInTheDocument();
	});

	it('should dynamically render a card', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		await act(async () => {
			render(
				<ColumnList
					dataArray={[
						testData.slide,
						{
							hasTripBuilder: true,
							...testData.accommodation,
						},
					]}
					listingsCategoryMap={testData.listingsCategoryMap}
					componentType='card'
					columnListTitle='Column List Title'
					columnListLink={{
						to: {
							url: 'www.simpleviewinc.com',
							target: '_blank',
						},
					}}
					data-testid='test-column-lists'
				/>,
			);
		});

		const cards = await screen.findAllByTestId('card');
		const test = await screen.findByTestId('test-column-lists');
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
				<ColumnList
					dataArray={[testData.slide]}
					listingsCategoryMap={testData.listingsCategoryMap}
					componentType='card'
					title='Column List Title'
					columnListTitle='Column List Title'
					columnListLink={{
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
