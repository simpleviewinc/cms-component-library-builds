import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import type { Coordinates, MapPoi, MapMarkerIcon } from './types';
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
	pois?: MapPoi[];
	/**
	 * Defaults to `MapProvider` determined center post scaling to fit pois. Sets the center point of the rendered map.
	 */
	defaultCenter?: Coordinates;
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
	onPOISelectHandler?: (id: MapPoi['id']) => void;
	/**
	 * Defaults to `''`. Set the default POI to be selected. When unset, no POI should be selected.
	 */
	defaultSelectedPOI?: MapPoi['id'];
	/**
	 * React state for selected POI
	 */
	selectedPOI?: MapPoi['id'];
	/**
	 * React state setter for selected POI
	 */
	setSelectedPOI?: React.Dispatch<
		React.SetStateAction<MapPoi['id'] | undefined>
	>;
	/**
	 *  Either an object with required `name` key and optional `appearance` key for FontAwesome icons (see `Icon` component), or a React element for SVG or custom icons.
	 */
	markerIcon?: MapMarkerIcon;
	/**
	 * Defaults to `''`. This is the access key for the map provider. This should be set in environment variables and not stored in git repositories.
	 */
	apiKey?: string;
	/**
	 * Option to set the width of the map container
	 */
	width?: string;
	/**
	 * Option to set the height of the map container
	 */
	height?: string;
} & SVComponentWithRef;

/**
 * The Map component displays a map with points of interest.
 *
 * CSS Custom Properties:
 * - `--icon-size`: The size of the POI marker icon. [`45px`]
 * - `--icon-color`: The color of the POI marker icon (applies only to FontAwesome icons). [`var(--brand-500)`]
 * - `--info-window-pointer-size`: The size of the pointer arrow on the top of the info window. [`10px`]
 * - `--map-width-override`: The width of the map container [`100%`]
 * - `--map-height-override`: The height of the map container [`100svh`]
 * - `--info-window-offset`: The gap between the POI marker icon and the info window. [`10px`]
 */

const emptyProps: Required<
	Pick<MapProps, 'onPanHandler' | 'pois' | 'onPOISelectHandler'>
> = {
	onPanHandler: () => null,
	pois: [],
	onPOISelectHandler: () => null,
};

const Map = ({
	provider = MapProviders.google,
	pois = emptyProps.pois,
	defaultCenter,
	zoom,
	onPanHandler = emptyProps.onPanHandler,
	onPOISelectHandler = emptyProps.onPOISelectHandler,
	defaultSelectedPOI = '',
	selectedPOI,
	setSelectedPOI,
	apiKey = '',
	markerIcon,
	width = '100%',
	height = '100svh',
	ref,
}: MapProps) => {
	let MapProvider: React.ReactNode;

	switch (provider) {
		// case MapProviders.somethingElse:
		// 	// Manipulate props to fit the provider if needed
		// 	MapProvider = <SomethingElseMapProvider />;
		// 	break;
		default:
			MapProvider = (
				<GoogleMapProvider
					ref={ref}
					pois={pois}
					defaultCenter={defaultCenter}
					zoom={typeof zoom === 'number' ? zoom : undefined}
					onPanHandler={onPanHandler}
					onPOISelectHandler={onPOISelectHandler}
					defaultSelectedPOI={
						typeof defaultSelectedPOI === 'number'
							? defaultSelectedPOI
							: undefined
					}
					selectedPOI={selectedPOI}
					setSelectedPOI={setSelectedPOI}
					markerIcon={markerIcon}
					apiKey={typeof apiKey === 'string' ? apiKey : ''}
					width={width}
					height={height}
				/>
			);
	}

	return <ErrorBoundary name='Map'>{MapProvider}</ErrorBoundary>;
};

export default Map;
