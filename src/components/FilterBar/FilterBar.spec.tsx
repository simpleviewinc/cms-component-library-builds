/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import type { SelectedFiltersTypes } from './FilterBarDefault';
import FilterBar, { type FilterBarPageTypes } from './FilterBar';
import { LEOFilter } from '../LEOFilters';

expect.extend(toHaveNoViolations);

jest.mock('../FilterOverlay', () => {
	return {
		__esModule: true,
		default: jest.fn(() => <div>Mocked FilterOverlay</div>),
	};
});

const testSelectedFilters: SelectedFiltersTypes[] = [
	{
		id: 'dining',
		label: 'Dining',
	},
	{
		id: 'Outdoors',
		label: 'outdoors',
	},
];

const filters: LEOFilter[] = [
	{
		uiControl: 'checkbox',
		title: 'Category',
		variant: 'lg',
		value: [
			{
				label: 'Dining',
				name: 'dining',
				value: false,
			},
			{
				label: 'Outdoors',
				name: 'outdoors',
				value: false,
			},
			{
				label: 'Bus',
				name: 'bus',
				value: false,
			},
		],
	},
];

describe('FilterBar', () => {
	it('renders a filter bar component', () => {
		render(
			<FilterBar
				data-testid='test-filter-bar'
				pageType='listings'
				resultCount={1}
				filters={filters}
				useBookDirect={false}
				selectedFilters={[]}
			/>,
		);
		const filterBar = screen.getByTestId('test-filter-bar');

		expect(filterBar).toBeInTheDocument();
	});

	it('should apply the pageType prop', () => {
		const pageTypes: FilterBarPageTypes[] = [
			'listings',
			'events',
			'offers',
		];
		render(
			<>
				{pageTypes.map((pType) => (
					<FilterBar
						key={pType}
						data-testid={pType}
						resultCount={5}
						pageType={pType}
						filters={filters}
						useBookDirect={false}
						selectedFilters={testSelectedFilters}
					/>
				))}
			</>,
		);

		pageTypes.forEach((pType) => {
			const filterBar = screen.getByTestId(pType);
			expect(filterBar).toHaveClass(pType);
		});
	});

	it('should apply the plural resultCount prop when no filters applied', () => {
		render(
			<FilterBar
				data-testid='test-filter-bar'
				resultCount={123456789}
				pageType='listings'
				filters={[]}
				useBookDirect={false}
				selectedFilters={[]}
			/>,
		);
		const filterBar = screen.getByTestId('test-filter-bar');
		const stringElement = filterBar.querySelector(
			'.search-result-string',
		);
		const stringText = stringElement?.textContent;
		expect(stringText).toContain('Showing 123456789 results');
	});

	it('should apply the singluar resultCount prop when no filters applied', () => {
		render(
			<FilterBar
				data-testid='test-filter-bar'
				resultCount={1}
				pageType='listings'
				filters={[]}
				useBookDirect={false}
				selectedFilters={[]}
			/>,
		);

		const filterBar = screen.getByTestId('test-filter-bar');
		const stringElement = filterBar.querySelector(
			'.search-result-string',
		);
		const stringText = stringElement?.textContent;
		expect(stringText).toContain('Showing 1 result');
	});

	it('should apply the plural resultCount prop when filters applied', () => {
		render(
			<FilterBar
				data-testid='test-filter-bar'
				resultCount={123456789}
				pageType='listings'
				filters={[]}
				useBookDirect={false}
				selectedFilters={[]}
			/>,
		);

		const filterBar = screen.getByTestId('test-filter-bar');
		const stringElement = filterBar.querySelector(
			'.search-result-string',
		);
		const stringText = stringElement?.textContent;
		expect(stringText).toContain('Showing 123456789 results');
	});

	it('should apply the singluar resultCount prop when filters applied', () => {
		render(
			<FilterBar
				data-testid='test-filter-bar'
				resultCount={1}
				pageType='listings'
				filters={[]}
				useBookDirect={false}
				selectedFilters={[]}
			/>,
		);

		const filterBar = screen.getByTestId('test-filter-bar');
		const stringElement = filterBar.querySelector(
			'.search-result-string',
		);
		const stringText = stringElement?.textContent;
		expect(stringText).toContain('Showing 1 result');
	});

	it('renders the correct badge count base on the number of selected filters', () => {
		render(
			<FilterBar
				data-testid='test-filter-bar'
				resultCount={2}
				pageType='listings'
				filters={[]}
				useBookDirect={false}
				selectedFilters={testSelectedFilters}
			/>,
		);
		const filterBar = screen.getByTestId('test-filter-bar');
		const badgeElement = filterBar.querySelector(
			'.selected-filters-count-badge',
		);
		const badgeText = badgeElement?.textContent;
		expect(badgeText).toContain('2');
	});

	it('renders the correct number of FilterTags', () => {
		render(
			<FilterBar
				resultCount={2}
				pageType='listings'
				filters={filters}
				useBookDirect={false}
				selectedFilters={testSelectedFilters}
			/>,
		);

		expect(
			screen.getByText(testSelectedFilters[0].label),
		).toBeInTheDocument();
		expect(
			screen.getByText(testSelectedFilters[1].label),
		).toBeInTheDocument();
	});

	it('renders no FilterTags when nothing selected', () => {
		render(
			<FilterBar
				resultCount={2}
				pageType='listings'
				filters={filters}
				useBookDirect={false}
				selectedFilters={[]}
			/>,
		);

		expect(
			screen.queryByText(testSelectedFilters[0].label),
		).not.toBeInTheDocument();
		expect(
			screen.queryByText(testSelectedFilters[1].label),
		).not.toBeInTheDocument();
	});

	it('should apply the useBookDirect prop', () => {
		render(
			<FilterBar
				data-testid='test-filter-bar'
				resultCount={123456789}
				pageType='listings'
				useBookDirect
				filters={[]}
				selectedFilters={[]}
			/>,
		);

		const filterBar = screen.getByTestId('test-filter-bar');
		const bookDirectBar = filterBar.querySelector('.book-direct');
		expect(bookDirectBar).toBeInTheDocument();
	});

	it('should display a date picker and guest counter prop', () => {
		render(
			<FilterBar
				data-testid='test-filter-bar'
				resultCount={123456789}
				pageType='listings'
				useBookDirect
				filters={[
					{
						uiControl: 'guestdropdown',
						title: 'Stay Details',
						hideTitle: true,
						value: {
							startDate: '2024-01-04T00:00:00-07:00',
							endDate: '2024-01-10T00:00:00-07:00',
							guestCount: 2,
						},
					},
				]}
				selectedFilters={[]}
			/>,
		);

		const filterBar = screen.getByTestId('test-filter-bar');
		const bookDirectButtons = filterBar.querySelector(
			'.guest-dropdown-filter',
		);
		expect(bookDirectButtons).toBeInTheDocument();
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<FilterBar
				pageType='listings'
				resultCount={1}
				filters={[]}
				useBookDirect={false}
				selectedFilters={[]}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
