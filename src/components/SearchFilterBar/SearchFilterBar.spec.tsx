/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import SearchFilterBar, {
	SearchFilterBarFilterButton,
} from './SearchFilterBar';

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
		count: 20,
		icon: {
			name: 'list',
			appearance: 'regular',
		},
	},
	{
		name: 'blog',
		label: 'Blog',
		count: 14,
		icon: {
			name: 'file-lines',
			appearance: 'regular',
		},
	},
	{
		name: 'articles',
		label: 'Articles',
		count: 10,
		icon: {
			name: 'newspaper',
			appearance: 'regular',
		},
	},
	{
		name: 'pages',
		label: 'Pages',
		count: 6,
		icon: {
			name: 'window',
			appearance: 'regular',
		},
	},
	{
		name: 'offers',
		label: 'Offers',
		count: 5,
		icon: {
			name: 'ticket',
			appearance: 'regular',
		},
	},
	{
		name: 'events',
		label: 'Events',
		count: 1,
		icon: {
			name: 'calendar-days',
			appearance: 'regular',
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

	it('should fire `onFilterButtonChange` callback with correct value', async () => {
		const user = userEvent.setup();

		const handleFilterChange = jest.fn();

		render(
			<SearchFilterBar
				filterButtons={btns}
				onFilterButtonChange={handleFilterChange}
			/>,
		);

		const input = screen.getAllByLabelText(/Offers/);
		await user.click(input[0]);

		expect(handleFilterChange).toHaveBeenCalledWith('offers');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<SearchFilterBar filterButtons={btns} />,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
