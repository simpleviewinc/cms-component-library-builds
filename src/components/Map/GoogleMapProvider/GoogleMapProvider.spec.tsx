import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';

import Map, { MapProviders } from '../Map';
import { POI } from '../types';

expect.extend(toHaveNoViolations);

/*
NOTE: The `onPanHandler` is not testable with jsdom, mouse drag events are only supported
			when testing with a real browser, which is not possible with GitHub actions.
			See: https://testing-library.com/docs/example-drag/
*/

const pois: POI[] = [
	{
		id: '1',
		title: 'Simpleview',
		description: 'Simpleview HQ',
		link: {
			url: 'https://simpleviewinc.com',
			target: '_blank',
		},
		loc: {
			lat: 32.369251,
			long: -110.967392,
		},
	},
	{
		id: '2',
		title: 'Visit Tucson',
		description: 'Visit Tucson Administation Office',
		link: {
			url: 'https://www.visittucson.org',
			target: '_blank',
		},
		loc: {
			lat: 32.22276,
			long: -110.97297,
		},
	},
];

describe('GoogleMapProvider', () => {
	it('shows and hides POI details on click', async () => {
		const user = userEvent.setup();

		render(
			<Map
				provider={MapProviders.google}
				pois={pois}
			/>,
		);

		expect(
			screen.queryByText(/Simpleview HQ/i),
		).not.toBeInTheDocument();

		await user.click(
			screen.getByLabelText(/Show information about Simpleview/i),
		);

		expect(screen.getByText(/Simpleview HQ/i)).toBeInTheDocument();

		await user.click(
			screen.getByLabelText(/Show information about Simpleview/i),
		);

		expect(
			screen.queryByText(/Simpleview HQ/i),
		).not.toBeInTheDocument();
	});

	it('shows a default selected POI', () => {
		render(
			<Map
				provider={MapProviders.google}
				pois={pois}
				defaultSelectedPOI='1'
			/>,
		);

		expect(screen.getByText(/Simpleview HQ/i)).toBeInTheDocument();
	});

	it('executes the `onPOISelectHandler` callback', async () => {
		const cb = jest.fn();
		const user = userEvent.setup();

		render(
			<Map
				provider={MapProviders.google}
				onPOISelectHandler={cb}
				pois={pois}
			/>,
		);

		await user.click(
			screen.getByLabelText(/Show information about Simpleview/i),
		);

		expect(cb).toHaveBeenCalledTimes(1);
	});

	it('executes the `onPanHandler` callback', async () => {
		const cb = jest.fn();
		const user = userEvent.setup();

		render(
			<Map
				provider={MapProviders.google}
				onPanHandler={cb}
				pois={pois}
			/>,
		);

		await user.keyboard('{arrowright}');

		expect(cb).toHaveBeenCalledTimes(1);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Map
				provider={MapProviders.google}
				pois={pois}
				defaultSelectedPOI='1'
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
