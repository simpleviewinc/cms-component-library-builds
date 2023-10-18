// TODO: Update Map tests/stories

import React from 'react';
import GoogleMap from 'google-map-react';

import type { POI, Coordinates } from '../types';
import styles from './GoogleMapProvider.module.css';
import Icon from '../../Icon';

export type GoogleMapProps = {
	/**
	 * Defaults to `[]`. An array of points of interest to be rendered on the map.
	 */
	pois?: POI[];
	/**
	 * Defaults to `MapProvider` determined center post scaling to fit pois. Sets the center point of the rendered map.
	 */
	centerPoint?: Coordinates;
	/**
	 * Defaults to `MapProvider` determined zoom level post scaling to fit pois. Sets the zoom level of the rendered map.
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
	markerIcon: React.ReactNode;
	/**
	 * Defaults to `''`. This is the access key for the map provider. This should be set in the environment variables.
	 */
	apiKey?: string;
} & React.HTMLAttributes<HTMLElement>;

export type MarkerProps = {
	// eslint-disable-next-line react/no-unused-prop-types
	lat: number;
	// eslint-disable-next-line react/no-unused-prop-types
	lng: number;
	id: string;
	title: string;
	description: string;
	icon: React.ReactNode;
	handler: (_id: string) => void;
} & React.HTMLAttributes<HTMLElement>;

const Marker = ({
	id,
	title,
	description,
	icon,
	handler,
}: MarkerProps) => (
	<button
		aria-label={`${title}: ${description}`}
		className={styles.marker}
		onClick={() => handler(id)}
	>
		{icon}
	</button>
);

const GoogleMapProvider: React.FC<GoogleMapProps> = ({
	apiKey = '',
	centerPoint,
	zoom,
	onPanHandler = () => {},
	pois = [],
	markerIcon,
	onPOISelectHandler = () => {},
}) => {
	// Return map bounds based on list of places
	function getMapBounds(map: any, maps: any) {
		const bounds = new maps.LatLngBounds();

		pois.forEach((poi) => {
			bounds.extend(new maps.LatLng(poi.loc.lat, poi.loc.long));
		});
		return bounds;
	}

	// Re-center map when resizing the window
	function bindResizeListener(map: any, maps: any, bounds: any) {
		maps.event.addDomListenerOnce(map, 'idle', () => {
			maps.event.addDomListener(window, 'resize', () => {
				map.fitBounds(bounds);
			});
		});
	}

	function apiIsLoaded(map: any, maps: any) {
		if (!centerPoint && !!pois.length) {
			const bounds = getMapBounds(map, maps);
			map.fitBounds(bounds);
			bindResizeListener(map, maps, bounds);
		}

		map.addListener('center_changed', onPanHandler);
	}

	return (
		<div className={styles.container}>
			<GoogleMap
				bootstrapURLKeys={{ key: apiKey }}
				defaultCenter={{
					lat: centerPoint?.lat || 0,
					lng: centerPoint?.long || 0,
				}}
				defaultZoom={zoom || 10}
				yesIWantToUseGoogleMapApiInternals
				onGoogleApiLoaded={({ map, maps }) =>
					apiIsLoaded(map, maps)
				}
			>
				{pois.map((poi) => (
					<Marker
						key={poi.id}
						id={poi.id}
						lat={poi.loc.lat}
						lng={poi.loc.long}
						title={poi.title || ''}
						description={poi.description || ''}
						icon={markerIcon}
						handler={onPOISelectHandler}
					/>
				))}
			</GoogleMap>
		</div>
	);
};

export default GoogleMapProvider;
