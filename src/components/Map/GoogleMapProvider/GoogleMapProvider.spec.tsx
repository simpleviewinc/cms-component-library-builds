/* eslint-disable testing-library/no-node-access */
import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe, toHaveNoViolations } from 'jest-axe';
import listingData, {
	listingsCategoryMapping,
} from '../../../utils/test-data/LEO/ListingTestData';
import Map, { MapProviders, MapIconOpts } from '../Map';
import RatePin from '../../RatePin';
import { POI } from '../types';

expect.extend(toHaveNoViolations);

/*
NOTE: The `onPanHandler` is not testable with jsdom, mouse drag events are only supported
			when testing with a real browser, which is not possible with GitHub actions.
			See: https://testing-library.com/docs/example-drag/
*/

const mapMarkerCustomSVG = (
	<svg
		data-testid='svg-marker'
		xmlns='http://www.w3.org/2000/svg'
		xmlSpace='preserve'
		viewBox='0 0 512 512'
	>
		<path
			d='M255.999 512c-38.654 0-75.126-6.898-102.695-19.422-29.671-13.478-46.01-32.194-46.01-52.697s16.341-39.218 46.01-52.697c27.57-12.525 64.041-19.422 102.695-19.422s75.126 6.898 102.696 19.422c29.671 13.478 46.01 32.194 46.01 52.697s-16.341 39.218-46.01 52.697C331.125 505.103 294.654 512 255.999 512zm0-127.507c-36.318 0-70.332 6.366-95.775 17.924-23.005 10.451-36.2 24.106-36.2 37.464s13.194 27.014 36.2 37.464c25.443 11.559 59.457 17.924 95.775 17.924s70.332-6.366 95.777-17.924c23.005-10.451 36.2-24.106 36.2-37.464s-13.194-27.014-36.2-37.464c-25.444-11.558-59.459-17.924-95.777-17.924z'
			style={{ fill: '#ccc' }}
		/>
		<path
			d='M429.361 129.533c-50.313-172.711-296.409-172.711-346.722 0-6.457 22.166-9.919 45.607-9.919 69.859 0 114.838 77.636 211.528 183.28 240.489C361.645 410.92 439.28 314.23 439.28 199.392c0-24.252-3.462-47.693-9.919-69.859z'
			style={{ fill: '#fc583d' }}
		/>
		<circle
			cx={256.005}
			cy={184.665}
			r={112.766}
			style={{ fill: '#e6e6e6' }}
		/>
		<path
			d='M192.316 184.658c0-53.848 37.747-98.873 88.222-110.075a113.17 113.17 0 0 0-24.539-2.686c-62.276 0-112.761 50.485-112.761 112.761S193.723 297.42 256 297.42c8.428 0 16.638-.932 24.539-2.686-50.476-11.203-88.223-56.227-88.223-110.076z'
			style={{ fill: '#ccc' }}
		/>
		<path
			d='m256 113.544 20.9 42.348 46.734 6.791-33.817 32.964 7.982 46.545L256 220.216l-41.8 21.976 7.983-46.545-33.817-32.964 46.734-6.791z'
			style={{ fill: '#ffca6c' }}
		/>
	</svg>
);

const pois: {
	poi: POI;
	markerIcon?: React.ReactNode | MapIconOpts | string;
}[] = [{ poi: listingData[0] }, { poi: listingData[1] }];

const poisWithMarker: {
	poi: POI;
	markerIcon?: React.ReactNode | MapIconOpts | string;
}[] = [
	{
		poi: listingData[0],
		markerIcon: (
			<RatePin
				data-testid='rate-marker'
				rate={99}
			/>
		),
	},
];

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

	it('shows a default POI marker', () => {
		render(
			<Map
				provider={MapProviders.google}
				pois={[pois[0]]}
				defaultSelectedPOI={listingData[0].recid}
				listingsCategoryMap={listingsCategoryMapping}
			/>,
		);

		const defaultMarker = document.querySelector(
			'.sv-map-marker-component',
		);
		expect(defaultMarker).toBeInTheDocument();
	});

	it('shows a custom POI marker', () => {
		render(
			<Map
				provider={MapProviders.google}
				pois={[pois[0]]}
				defaultSelectedPOI={listingData[0].recid}
				markerIcon={mapMarkerCustomSVG}
				listingsCategoryMap={listingsCategoryMapping}
			/>,
		);

		expect(screen.getByTestId('svg-marker')).toBeInTheDocument();
	});

	it('shows a unique POI marker', () => {
		render(
			<Map
				provider={MapProviders.google}
				pois={poisWithMarker}
				defaultSelectedPOI={listingData[0].recid}
				listingsCategoryMap={listingsCategoryMapping}
			/>,
		);

		expect(screen.getByTestId('rate-marker')).toBeInTheDocument();
		expect(screen.getByText('$99')).toBeInTheDocument();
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
		const label = `Show information about ${pois[0].poi.title}`;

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
