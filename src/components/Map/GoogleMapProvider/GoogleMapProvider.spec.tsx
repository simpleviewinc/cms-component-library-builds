import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import listingData, {
	listingsCategoryMapping,
} from '../../../utils/test-data/LEO/ListingTestData';
import Map, { MapProviders } from '../Map';
import { POI } from '../types';

expect.extend(toHaveNoViolations);

/*
NOTE: The `onPanHandler` is not testable with jsdom, mouse drag events are only supported
			when testing with a real browser, which is not possible with GitHub actions.
			See: https://testing-library.com/docs/example-drag/
*/

const pois: POI[] = [listingData[0], listingData[1]];

describe('GoogleMapProvider', () => {
	it('shows a default selected POI', () => {
		render(
			<Map
				provider={MapProviders.google}
				pois={pois}
				defaultSelectedPOI={listingData[0].recid}
				listingsCategoryMap={listingsCategoryMapping}
			/>,
		);
		const { title } = listingData[0];

		expect(screen.getByText(title)).toBeInTheDocument();
	});

	it('executes the `onPOISelectHandler` callback', async () => {
		const cb = jest.fn();
		const user = userEvent.setup();

		render(
			<Map
				provider={MapProviders.google}
				onPOISelectHandler={cb}
				pois={pois}
				listingsCategoryMap={listingsCategoryMapping}
			/>,
		);
		const label = `Show information about ${pois[0].title}`;

		await user.click(screen.getByLabelText(label));

		expect(cb).toHaveBeenCalledTimes(1);
	});

	it('should not have any testable a11y violations', async () => {
		const { container } = render(
			<Map
				provider={MapProviders.google}
				pois={pois}
				defaultSelectedPOI={listingData[0].recid}
				listingsCategoryMap={listingsCategoryMapping}
			/>,
		);
		const results = await axe(container);

		expect(results).toHaveNoViolations();
	});
});
