/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import FilterBar, {
	FilterBarPageTypes,
	FiltersTypes,
} from './FilterBar';

expect.extend(toHaveNoViolations);

jest.mock('react', () => ({
	...jest.requireActual('react'),
	useEffect: jest.fn(),
}));

const mockSetSelectedFilters = jest.fn();
const testSelectedFilters: FiltersTypes[] = [
	{
		id: 'filter-test-id-1',
		label: 'Test Label 1',
	},
	{
		id: 'filter-test-id-2',
		label: 'Test Label 2',
	},
];

describe('FilterBar', () => {
	it('renders a filter bar component', () => {
		render(
			<FilterBar
				data-testid='test-filter-bar'
				pageType='listings'
				resultCount={1}
				selectedFilters={[]}
				setSelectedFilters={mockSetSelectedFilters}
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
						selectedFilters={testSelectedFilters}
						setSelectedFilters={mockSetSelectedFilters}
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
				selectedFilters={[]}
				setSelectedFilters={mockSetSelectedFilters}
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
				selectedFilters={[]}
				setSelectedFilters={mockSetSelectedFilters}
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
				selectedFilters={testSelectedFilters}
				setSelectedFilters={mockSetSelectedFilters}
			/>,
		);

		const filterBar = screen.getByTestId('test-filter-bar');
		const stringElement = filterBar.querySelector(
			'.search-result-string',
		);
		const stringText = stringElement?.textContent;
		expect(stringText).toContain(
			'123456789 Listings match your filters',
		);
	});

	it('should apply the singluar resultCount prop when filters applied', () => {
		render(
			<FilterBar
				data-testid='test-filter-bar'
				resultCount={1}
				pageType='listings'
				selectedFilters={testSelectedFilters}
				setSelectedFilters={mockSetSelectedFilters}
			/>,
		);

		const filterBar = screen.getByTestId('test-filter-bar');
		const stringElement = filterBar.querySelector(
			'.search-result-string',
		);
		const stringText = stringElement?.textContent;
		expect(stringText).toContain('1 Listing matches your filters');
	});

	it('renders the correct badge count base on the number of selected filters', () => {
		render(
			<FilterBar
				data-testid='test-filter-bar'
				resultCount={2}
				pageType='listings'
				selectedFilters={testSelectedFilters}
				setSelectedFilters={mockSetSelectedFilters}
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
				selectedFilters={testSelectedFilters}
				setSelectedFilters={mockSetSelectedFilters}
			/>,
		);

		expect(screen.getByText('Test Label 1')).toBeInTheDocument();
		expect(screen.getByText('Test Label 2')).toBeInTheDocument();
	});

	it('renders no FilterTags when nothing selected', () => {
		render(
			<FilterBar
				resultCount={2}
				pageType='listings'
				selectedFilters={[]}
				setSelectedFilters={mockSetSelectedFilters}
			/>,
		);

		expect(
			screen.queryByText('Test Label 1'),
		).not.toBeInTheDocument();
		expect(
			screen.queryByText('Test Label 2'),
		).not.toBeInTheDocument();
	});

	it('should apply the useBookDirect prop', () => {
		render(
			<FilterBar
				data-testid='test-filter-bar'
				resultCount={123456789}
				pageType='listings'
				useBookDirect
				selectedFilters={[]}
				setSelectedFilters={mockSetSelectedFilters}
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
				selectedFilters={[]}
				setSelectedFilters={mockSetSelectedFilters}
			/>,
		);

		const filterBar = screen.getByTestId('test-filter-bar');
		const bookDirectButtons = filterBar.querySelector(
			'.book-direct-buttons',
		);
		expect(bookDirectButtons).toBeInTheDocument();

		const bdDialogs = screen.getAllByRole('dialog');
		expect(bdDialogs.length).toEqual(2);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<FilterBar
				pageType='listings'
				resultCount={1}
				selectedFilters={[]}
				setSelectedFilters={jest.fn()}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
