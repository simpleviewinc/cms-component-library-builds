import React from 'react';
import { render, screen } from '@testing-library/react';

import Map, { MapProviders } from '../Map';

describe('GoogleMapProvider', () => {
	it('shows the default selected POI', () => {
		render(
			<Map
				provider={MapProviders.google}
				pois={[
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
						description:
							'Visit Tucson Administation Office',
						link: {
							url: 'https://www.visittucson.org',
							target: '_blank',
						},
						loc: {
							lat: 32.22276,
							long: -110.97297,
						},
					},
				]}
				defaultSelectedPOI='1'
			/>,
		);

		expect(screen.getByText(/Simpleview HQ/i)).toBeInTheDocument();
	});
});
