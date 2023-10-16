// TODO: Update Map tests/stories

import React from 'react';
import GoogleMapReact from 'google-map-react';

import type { POI, Coordinates } from '../types';
import styles from './GoogleMapProvider.module.css';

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
	markerIcon?: React.ReactNode;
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
	description: React.ReactNode | string;
} & React.HTMLAttributes<HTMLElement>;

const Marker = ({ description }: MarkerProps) => (
	<p>{description}</p>
);

const GoogleMap: React.FC<GoogleMapProps> = ({
	apiKey = '',
	centerPoint,
	zoom,
	pois = [],
}) => {
	return (
		<div className={styles.container}>
			<GoogleMapReact
				bootstrapURLKeys={{ key: apiKey }}
				defaultCenter={{ lat: centerPoint?.lat || 0, lng: centerPoint?.long || 0 }}
				defaultZoom={zoom}
			>
				{pois.map((poi) => (
					<Marker
						key={poi.id}
						lat={poi.loc.lat}
						lng={poi.loc.long}
						description={poi.description || ''}
					/>
				))}
			</GoogleMapReact>
		</div>
	);
};

export default GoogleMap;
