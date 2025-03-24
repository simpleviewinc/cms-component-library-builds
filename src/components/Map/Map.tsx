import React, { forwardRef } from 'react';
import { SVComponent } from '../../types/shared';
import Icon, { IconProps } from '../Icon';
import type { POI, Coordinates } from './types';
import GoogleMapProvider from './GoogleMapProvider';
import MapMarkerDefaultSVG from './MapMarkerDefaultSVG';
import { ListingCategoryMap } from '../../types/LEO/LEOSharedTypes';
import ErrorBoundary from '../ErrorBoundary';

export enum MapProviders {
	google = 'map-provider-google',
	// mapbox = 'map-provider-mapbox',
}

export type MapIconOpts = Omit<
	IconProps,
	'iconSize' | 'customSize' | 'widthType'
>;

export type MapProps = {
	/**
	 * Defaults to `MapProviders.google`. This sets the maps library that should be used to render the map.
	 */
	provider?: MapProviders;
	/**
	 * Defaults to `[]`. An array of points of interest to be rendered on the map.
	 */
	pois?: {
		poi: POI;
		markerIcon?: React.ReactNode | MapIconOpts | string;
	}[];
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
	onPOISelectHandler?: (_id: POI['recid']) => void;
	/**
	 * Defaults to `''`. Set the default POI to be selected. When unset, no POI should be selected.
	 */
	defaultSelectedPOI?: POI['recid'];
	/**
	 * React state for selected POI
	 */
	selectedPOI?: POI['recid'];
	/**
	 * React state setter for selected POI
	 */
	setSelectedPOI?: React.Dispatch<
		React.SetStateAction<POI['recid'] | undefined>
	>;
	/**
	 *  Either an object with required `name` key and optional `appearance` key for FontAwesome icons (see `Icon` component), or a React element for SVG or custom icons.
	 */
	markerIcon?: React.ReactNode | MapIconOpts | string;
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
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap?: ListingCategoryMap;
} & SVComponent &
	React.HTMLAttributes<HTMLElement>;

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

const Map = forwardRef<HTMLDivElement, MapProps>(function Map(
	{
		provider = MapProviders.google,
		pois = [],
		centerPoint,
		zoom,
		onPanHandler = () => {},
		onPOISelectHandler = (_id: POI['recid']) => {},
		defaultSelectedPOI = '',
		selectedPOI,
		setSelectedPOI,
		apiKey = '',
		listingsCategoryMap,
		markerIcon,
		width = '100%',
		height = '100svh',
	},
	ref,
) {
	let MapProvider: React.ReactNode;

	const formatMarker = (
		submittedMarker: React.ReactNode | MapIconOpts | string,
	): React.ReactNode => {
		let marker: React.ReactNode = (
			<div className='sv-map-marker-component'>
				{MapMarkerDefaultSVG}
			</div>
		);
		if (React.isValidElement(submittedMarker)) {
			marker = (
				<div className='sv-map-marker-component'>
					{submittedMarker}
				</div>
			);
		} else if (
			typeof submittedMarker === 'object' &&
			(submittedMarker as MapIconOpts)?.name
		) {
			marker = (
				<Icon
					className='sv-map-marker-icon'
					{...(submittedMarker as MapIconOpts)}
					iconSize='custom'
					customSize={undefined}
					widthType='fixed'
				/>
			);
		}
		return marker;
	};
	const marker = formatMarker(markerIcon);

	const poisWithFormattedMarker = pois.map((poi) => {
		if (poi.markerIcon) {
			return {
				...poi,
				markerIcon: formatMarker(
					poi.markerIcon,
				) as React.ReactNode,
			};
		}
		return { ...poi } as {
			poi: POI;
			markerIcon?: React.ReactNode;
		};
	});

	switch (provider) {
		// case MapProviders.somethingElse:
		// 	// Manipulate props to fit the provider if needed
		// 	MapProvider = <SomethingElseMapProvider />;
		// 	break;
		default:
			MapProvider = (
				<GoogleMapProvider
					ref={ref}
					pois={poisWithFormattedMarker}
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
						typeof defaultSelectedPOI === 'number'
							? defaultSelectedPOI
							: undefined
					}
					selectedPOI={selectedPOI}
					setSelectedPOI={setSelectedPOI}
					markerIcon={marker}
					apiKey={typeof apiKey === 'string' ? apiKey : ''}
					width={width}
					height={height}
					listingsCategoryMap={listingsCategoryMap}
				/>
			);
	}

	return <ErrorBoundary name='Map'>{MapProvider}</ErrorBoundary>;
});

export default Map;
