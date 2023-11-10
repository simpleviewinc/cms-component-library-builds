import React from 'react';
import { SVComponent } from '../../types/shared';
import Icon from '../Icon';

import type { POI, Coordinates } from './types';

import GoogleMapProvider from './GoogleMapProvider';
import ErrorBoundary from '../ErrorBoundary';

export enum MapProviders {
	google = 'map-provider-google',
	// mapbox = 'map-provider-mapbox',
}

export type MapProps = {
	/**
	 * Defaults to `MapProviders.google`. This sets the maps library that should be used to render the map.
	 */
	provider?: MapProviders;
	/**
	 * Defaults to `[]`. An array of points of interest to be rendered on the map.
	 */
	pois?: POI[];
	/**
	 * Defaults to `MapProvider` determined center post scaling to fit pois. Sets the center point of the rendered map.
	 */
	centerPoint?: Coordinates;
	/**
	 * Defaults to `MapProvider` determined zoom level post scaling to fit pois. Sets the zoom level of the rendered map. (Ignored if `centerPoint` is not set)
	 */
	zoom?: number;
	/**
	 * Defaults to `() => {}`. This function runs whenever the map is panned. Ideal for performing a new search within the new bounds of the panned map.
	 */
	onPanHandler?: () => void;
	/**
	 * Defaults to `(id) => {}`. This function runs whenever a POI is selected on the map. The id of the POI should be passed to this function in the arguments.
	 */
	onPOISelectHandler?: (_id: string) => void;
	/**
	 * Defaults to `''`. Set the default POI to be selected. When unset, no POI should be selected.
	 */
	defaultSelectedPOI?: POI['id'];
	/**
	 * Defaults to FontAwesome`map-marker-alt`. This is the icon that should be used to render the POI marker on the map.
	 */
	markerIcon?: React.ReactNode;
	/**
	 * Defaults to `''`. This is the access key for the map provider. This should be set in the environment variables.
	 */
	apiKey?: string;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

const defaultMarkerIcon = (
	<Icon
		name='map-marker-alt'
		appearance='solid'
	/>
);

const Map: React.FC<MapProps> = ({
	provider = MapProviders.google,
	pois = [],
	centerPoint,
	zoom,
	onPanHandler = () => {},
	onPOISelectHandler = (_id: string) => {},
	defaultSelectedPOI = '',
	apiKey = '',
	markerIcon = (
		<Icon
			name='map-marker-alt'
			appearance='solid'
		/>
	),
}) => {
	let MapProvider: React.ReactNode;

	switch (provider) {
		// case MapProviders.somethingElse:
		// 	// Manipulate props to fit the provider if needed
		// 	MapProvider = <SomethingElseMapProvider />;
		// 	break;
		default:
			MapProvider = (
				<GoogleMapProvider
					pois={pois}
					centerPoint={
						typeof centerPoint?.lat === 'number' &&
						typeof centerPoint?.long === 'number'
							? centerPoint
							: undefined
					}
					zoom={typeof zoom === 'number' ? zoom : undefined}
					onPanHandler={onPanHandler}
					onPOISelectHandler={onPOISelectHandler}
					defaultSelectedPOI={
						typeof defaultSelectedPOI === 'string'
							? defaultSelectedPOI
							: undefined
					}
					markerIcon={
						React.isValidElement(markerIcon)
							? markerIcon
							: defaultMarkerIcon
					}
					apiKey={typeof apiKey === 'string' ? apiKey : ''}
				/>
			);
	}

	return <ErrorBoundary name='Map'>{MapProvider}</ErrorBoundary>;
};

export default Map;
