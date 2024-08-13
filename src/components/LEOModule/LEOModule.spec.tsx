/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import LEOModule from './LEOModule';

expect.extend(toHaveNoViolations);

jest.mock('react', () => ({
	...jest.requireActual('react'),
	useEffect: jest.fn(),
}));

describe('LEO Module', () => {
	it('renders a Listings LEO Module component', () => {
		render(
			<LEOModule
				type='listings'
				data-testid='listings-module'
			/>,
		);
		const listingsComponent = screen.getByTestId('listings-module');
		expect(listingsComponent).toBeInTheDocument();
		expect(listingsComponent).toHaveClass('listings');
	});

	it('renders an events LEO Module component', () => {
		render(
			<LEOModule
				type='events'
				data-testid='events-module'
			/>,
		);
		const eventsComponent = screen.getByTestId('events-module');
		expect(eventsComponent).toBeInTheDocument();
		expect(eventsComponent).toHaveClass('events');
	});

	it('renders an offers LEO Module component', () => {
		render(
			<LEOModule
				type='offers'
				data-testid='offers-module'
			/>,
		);
		const offersComponent = screen.getByTestId('offers-module');
		expect(offersComponent).toBeInTheDocument();
		expect(offersComponent).toHaveClass('offers');
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<LEOModule
				type='listings'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
