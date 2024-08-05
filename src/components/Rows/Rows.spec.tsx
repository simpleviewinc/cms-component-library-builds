/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { act, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import Rows from './Rows';
import * as testData from '../../utils/test-data';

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

	it('should render row title', async () => {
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
						url: 'www.simpleviewinc.com',
						target: '_blank',
					}}
					data-testid='test-rows'
				/>,
			);
		});

		const card = await screen.findByTestId('test-rows');
		const hasTitle = card.textContent?.includes('Row Title');
		expect(hasTitle).toBeTruthy();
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
						url: 'www.simpleviewinc.com',
						target: '_blank',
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
		const awaittedContainer  = await act(async () => {
			const { container } = render(
				<Rows
					dataArray={[testData.slide]}
					listingsCategoryMap={testData.listingsCategoryMap}
					componentType='card'
					title='Row Title'
					rowTitle='Row Title'
					rowLink={{
						url: 'www.simpleviewinc.com',
						target: '_blank',
					}}
				/>,
			);
			return container;
		});

		const results = await axe(awaittedContainer);
		expect(results).toHaveNoViolations();
	});
});
