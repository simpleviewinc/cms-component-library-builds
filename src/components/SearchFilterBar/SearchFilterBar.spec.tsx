/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import {
	faCalendarDays,
	faFileLines,
	faList,
	faNewspaper,
	faTicket,
	faWindow,
} from '@fortawesome/pro-regular-svg-icons';
import SearchFilterBar from './SearchFilterBar';
import { SearchFilterBarFilterButton } from './SearchFilterBarTypes';

expect.extend(toHaveNoViolations);

jest.mock('react', () => ({
	...jest.requireActual('react'),
	useEffect: jest.fn(),
}));

const btns: SearchFilterBarFilterButton[] = [
	{
		name: 'all',
		label: 'All',
		count: 56,
	},
	{
		name: 'listings',
		label: 'Listings',
		count: 0,
		icon: {
			def: faList,
		},
	},
	{
		name: 'blog',
		label: 'Blog',
		icon: {
			def: faFileLines,
		},
	},
	{
		name: 'articles',
		label: 'Articles',
		count: 10,
		icon: {
			def: faNewspaper,
		},
	},
	{
		name: 'pages',
		label: 'Pages',
		count: 6,
		icon: {
			def: faWindow,
		},
	},
	{
		name: 'offers',
		label: 'Offers',
		count: 5,
		icon: {
			def: faTicket,
		},
	},
	{
		name: 'events',
		label: 'Events',
		count: 1,
		icon: {
			def: faCalendarDays,
		},
	},
];

describe('SearchFilterBar', () => {
	it('should fire `onQueryChange` callback with the correct value', async () => {
		const user = userEvent.setup();

		const handleQueryChange = jest.fn();

		render(
			<SearchFilterBar
				filterButtons={btns}
				onQueryChange={handleQueryChange}
			/>,
		);

		const input = screen.getByRole('textbox', { name: 'Search' });
		await user.type(input, 'potato');

		expect(handleQueryChange).toHaveBeenCalledWith('potato');
	});

	it('should display the filter count alongside the filter label', async () => {
		render(
			<SearchFilterBar
				filterButtons={btns}
				query='test'
			/>,
		);

		expect(
			screen.getByRole('radio', { name: /All/ }),
		).toHaveAccessibleName('All (56)');
		expect(
			screen.getByRole('radio', { name: /Listings/ }),
		).toHaveAccessibleName('Listings (0)');
	});

	it('should display nothing alongside filter when no count is provided', async () => {
		render(
			<SearchFilterBar
				filterButtons={btns}
				query='test'
			/>,
		);

		expect(
			screen.getByRole('radio', { name: /Blog/ }),
		).toHaveAccessibleName('Blog');
	});

	it('should show informational text if a filter a count is selected', async () => {
		render(
			<SearchFilterBar
				filterButtons={btns}
				selectedFilterButton='articles'
				query='test'
			/>,
		);

		expect(
			screen.getByText((_, element) => {
				return Boolean(
					element?.textContent?.trim() ===
						'10 results in Articles. Filter by using the buttons below.',
				);
			}),
		).toBeInTheDocument();
	});

	it('should show informational text if a filter no count is selected', async () => {
		render(
			<SearchFilterBar
				filterButtons={btns}
				selectedFilterButton='blog'
				query='test'
			/>,
		);

		expect(
			screen.getByText((_, element) => {
				return Boolean(
					element?.textContent?.trim() ===
						'Filtered by Blog. Filter by using the buttons below.',
				);
			}),
		).toBeInTheDocument();
	});

	it('should show informational text if no query is provided', async () => {
		render(<SearchFilterBar filterButtons={btns} />);

		expect(
			screen.getByText(
				'Enter a search query above to find results.',
			),
		).toBeInTheDocument();
	});

	it('should fire `onFilterButtonChange` callback with correct value', async () => {
		const user = userEvent.setup();

		const handleFilterChange = jest.fn();

		render(
			<SearchFilterBar
				filterButtons={btns}
				onFilterButtonChange={handleFilterChange}
				query='test'
			/>,
		);

		const input = screen.getAllByLabelText(/Offers/);
		await user.click(input[0]);

		expect(handleFilterChange).toHaveBeenCalledWith('offers');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<SearchFilterBar
				filterButtons={btns}
				query='test'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
