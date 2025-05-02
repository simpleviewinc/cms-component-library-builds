/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { act, render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import userEvent from '@testing-library/user-event';
import { DataType } from '../../types/data-types';
import { accommodation, restaurant, attraction, event, listingsCategoryMap } from '../../utils/test-data';
import Page404 from './Page404';

expect.extend(toHaveNoViolations);

jest.mock('react', () => ({
	...jest.requireActual('react'),
	useEffect: jest.fn(),
}));

// Mock the dynamic import
const createMockComponent = (testId: string) => {
  const MockComponent: React.FC = () => (
    <div data-testid={testId}>{`${testId} Component`}</div>
  );
  return MockComponent;
};
jest.mock('../IconTile', () => createMockComponent('icontile'));

const data: DataType[] = [
  {
    hasTripBuilder: true,
    ...accommodation,
    title: 'Hotels',
  },
  {
    hasTripBuilder: true,
    ...restaurant,
    title: 'Restaurants',
  },
  { hasTripBuilder: true, ...event, title: 'Things To Do' },
  {
    hasTripBuilder: true,
    ...attraction,
    title: 'Attractions',
  },
];
const title = 'This is a title string';
const subtitle = 'This is a subtitle string';

describe('Page404', () => {
  afterEach(() => {
		jest.clearAllMocks();
	});

  it('should render a 404 page with a title and subtitle', () => {
    render(
      <Page404 title={title} subtitle={subtitle} />,
    );
    const titleEl = screen.getByText(title);
    expect(titleEl).toBeVisible();
    const subtitleEl = screen.getByText(subtitle);
    expect(subtitleEl).toBeVisible();
  });

  it('should render a row component', async () => {
		// eslint-disable-next-line testing-library/no-unnecessary-act
		await act(async () => {
			render(
				<Page404
					rowProps={{
						dataArray: data,
						listingsCategoryMap,
						componentType: 'iconTile',
						fullwidth: true,
					}}
				/>,
			);
		});
		data.forEach(async(datum) => {
			const slideTitleEl = await screen.findByText(datum.title);
			expect(slideTitleEl).toBeVisible();
		});
  });

  it('should fire `onQueryChange` callback with the correct value', async () => {
		const user = userEvent.setup();

		const handleQueryChange = jest.fn();

		render(
			<Page404
				onSearchQueryChange={handleQueryChange}
			/>,
		);

		const input = screen.getByRole('textbox', { name: 'Search' });
		await user.type(input, 'thing1');

		expect(handleQueryChange).toHaveBeenCalledWith('thing1');
	});

  it('should not have any testable a11y violations', async () => {
    const { container } = render(<Page404 title={title} />);
    const results = await axe(container);

    expect(results).toHaveNoViolations();
  });
});