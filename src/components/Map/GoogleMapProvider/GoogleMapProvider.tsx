import React, { useMemo } from 'react';
import GoogleMap from 'google-map-react';
import Marker from './GoogleMapMarker';
import type { Coordinates, MapPoi, MapMarkerIcon } from '../types';
import styles from './GoogleMapProvider.module.css';
import { SVComponentWithRef } from '../../../types/shared';

export type GoogleMapProps = {
	/**
	 * Defaults to `[]`. An array of points of interest to be rendered on the map.
	 */
	pois: MapPoi[];
	/**
	 * Defaults to `MapProvider` determined center post scaling to fit pois. Sets the center point of the rendered map.
	 */
	defaultCenter?: Coordinates;
	/**
	 * Defaults to `MapProvider` determined zoom level post scaling to fit pois. Sets the zoom level of the rendered map.
	 */
	zoom?: number;
	/**
	 * Defaults to `() => {}`. This function runs whenever the map is panned. Ideal for performing a new search within the new bounds of the panned map.
	 */
	onPanHandler: () => void;
	/**
	 * Defaults to `(id) => {}`. This function runs whenever a POI is selected on the map. The id of the POI should be passed to this function in the arguments.
	 */
	onPOISelectHandler: (id: MapPoi['id']) => void;
	/**
	 * Defaults to `''`. Set the default POI to be selected. When unset, no POI should be selected. (ignored when passing `selectedPOI` and `setSelectedPOI` as React state).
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
	 * Defaults to FontAwesome`map-marker-alt`. This is the icon that should be used to render the POI marker on the map.
	 */
	markerIcon: MapMarkerIcon;
	/**
	 * Defaults to `''`. This is the access key for the map provider. This should be set in the environment variables.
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

const GoogleMapProvider = ({
	apiKey = '',
	defaultCenter,
	zoom,
	onPanHandler,
	pois,
	markerIcon,
	onPOISelectHandler,
	defaultSelectedPOI,
	selectedPOI: selectedPOIArg,
	setSelectedPOI: setSelectedPOIArg,
	width = '100%',
	height = '100svh',
	ref,
	...otherProps
}: GoogleMapProps) => {
	const [selectedPOIFallback, setSelectedPOIFallback] =
		React.useState<MapPoi['id'] | undefined>(
			defaultSelectedPOI || selectedPOIArg,
		);

	// use the provided state setter or fallback to internal state
	const selectedPOI = setSelectedPOIArg
		? selectedPOIArg
		: selectedPOIFallback;
	const setSelectedPOI = setSelectedPOIArg || setSelectedPOIFallback;

	const validPois = useMemo(
		() =>
			pois.filter(
				({ latitude, longitude }) =>
					latitude >= -90 &&
					latitude <= 90 &&
					longitude >= -180 &&
					longitude <= 180,
			),
		[pois],
	);
	// eslint-disable-next-line @typescript-eslint/no-explicit-any -- This is the type from the google-map-react library
	function getMapBounds(map: any, maps: any) {
		const bounds = new maps.LatLngBounds();

		validPois.forEach(({ latitude, longitude }) => {
			bounds.extend(new maps.LatLng(latitude, longitude));
		});

		return bounds;
	}

	// eslint-disable-next-line @typescript-eslint/no-explicit-any -- This is the type from the google-map-react library
	function bindResizeListener(map: any, maps: any, bounds: any) {
		maps.event.addDomListenerOnce(map, 'idle', () => {
			maps.event.addDomListener(window, 'resize', () => {
				map.fitBounds(bounds);
			});
		});
	}

	// eslint-disable-next-line @typescript-eslint/no-explicit-any -- This is the type from the google-map-react library
	function apiIsLoaded(map: any, maps: any) {
		if (!defaultCenter && pois.length > 0) {
			const bounds = getMapBounds(map, maps);
			map.fitBounds(bounds);
			bindResizeListener(map, maps, bounds);
		}

		map.addListener('center_changed', onPanHandler);
	}

	const resolvedDefaultCenter = useMemo<Coordinates>(() => {
		if (defaultCenter) {
			return defaultCenter;
		}

		if (pois.length > 0) {
			return {
				latitude:
					pois.reduce((acc, poi) => acc + poi.latitude, 0) /
					pois.length,
				longitude:
					pois.reduce((acc, poi) => acc + poi.longitude, 0) /
					pois.length,
			};
		}

		return {
			latitude: 0,
			longitude: 0,
		};
	}, [defaultCenter, pois]);

	return (
		<div
			className={`${styles.container} map-container`}
			style={
				{
					'--map-width': width,
					'--map-height': height,
					...otherProps.style,
				} as React.CSSProperties
			}
			ref={ref}
			{...otherProps}
		>
			<GoogleMap
				bootstrapURLKeys={{ key: apiKey }}
				defaultCenter={{
					lat: resolvedDefaultCenter.latitude,
					lng: resolvedDefaultCenter.longitude,
				}}
				defaultZoom={zoom || 1}
				yesIWantToUseGoogleMapApiInternals
				options={{
					clickableIcons: false,
				}}
				onGoogleApiLoaded={({ map, maps }) =>
					apiIsLoaded(map, maps)
				}
			>
				{validPois.map(
					({
						id,
						icon,
						title,
						slideProps,
						latitude,
						longitude,
					}) => {
						return (
							<Marker
								id={id}
								key={id}
								// @ts-expect-error - Lat/lng is used by the intermediary component put in place by Google maps I guess...
								lat={latitude}
								lng={longitude}
								icon={icon || markerIcon}
								handler={onPOISelectHandler}
								isSelected={Boolean(
									selectedPOI && selectedPOI === id,
								)}
								setSelectedPOI={setSelectedPOI}
								title={title}
								slideProps={slideProps}
							/>
						);
					},
				)}
			</GoogleMap>
		</div>
	);
};

export default GoogleMapProvider;
