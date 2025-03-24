import React, { forwardRef } from 'react';
import GoogleMap from 'google-map-react';
import Marker from './GoogleMapMarker';
import type { POI, Coordinates } from '../types';
import { ListingCategoryMap } from '../../../types/LEO/LEOSharedTypes';
import styles from './GoogleMapProvider.module.css';

export type GoogleMapProps = {
	/**
	 * Defaults to `[]`. An array of points of interest to be rendered on the map.
	 */
	pois?: {
		poi: POI;
		markerIcon?: React.ReactNode;
	}[];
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
	onPOISelectHandler?: (_id: POI['recid']) => void;
	/**
	 * Defaults to `''`. Set the default POI to be selected. When unset, no POI should be selected. (ignored when passing `selectedPOI` and `setSelectedPOI` as React state).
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
	 * Defaults to FontAwesome`map-marker-alt`. This is the icon that should be used to render the POI marker on the map.
	 */
	markerIcon: React.ReactNode;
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
	/**
	 * An object with category IDs grouped into macro-categories.
	 */
	listingsCategoryMap?: ListingCategoryMap;
} & React.HTMLAttributes<HTMLElement>;

const GoogleMapProvider = forwardRef<HTMLDivElement, GoogleMapProps>(
	function GoogleMapProvider(
		{
			apiKey = '',
			centerPoint,
			zoom,
			onPanHandler = () => {},
			pois = [],
			markerIcon,
			onPOISelectHandler = () => {},
			listingsCategoryMap,
			defaultSelectedPOI,
			selectedPOI: selectedPOIArg,
			setSelectedPOI: setSelectedPOIArg,
			width = '100%',
			height = '100svh',
			...otherProps
		},
		ref,
	) {
		const [selectedPOIFallback, setSelectedPOIFallback] =
			React.useState<POI['recid'] | undefined>(
				defaultSelectedPOI || selectedPOIArg,
			);

		// use the provided state setter or fallback to internal state
		const selectedPOI = setSelectedPOIArg
			? selectedPOIArg
			: selectedPOIFallback;
		const setSelectedPOI =
			setSelectedPOIArg || setSelectedPOIFallback;

		const [validPOIs, setValidPOIs] = React.useState(pois);

		React.useEffect(() => {
			const validatedPOIs = pois.filter((poi) => {
				if (
					!!poi.poi.latitude &&
					!!poi.poi.longitude &&
					poi.poi.latitude >= -90 &&
					poi.poi.latitude <= 90 &&
					poi.poi.longitude >= -180 &&
					poi.poi.longitude <= 180
				) {
					// has a location and valid lat & long
					return true;
				}
				return false;
			});
			setValidPOIs(validatedPOIs);
		}, [pois]);

		// eslint-disable-next-line @typescript-eslint/no-explicit-any -- This is the type from the google-map-react library
		function getMapBounds(map: any, maps: any) {
			const bounds = new maps.LatLngBounds();

			validPOIs.forEach((poi) => {
				bounds.extend(
					new maps.LatLng(
						poi.poi.latitude,
						poi.poi.longitude,
					),
				);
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
			if (!centerPoint && !!pois.length) {
				const bounds = getMapBounds(map, maps);
				map.fitBounds(bounds);
				bindResizeListener(map, maps, bounds);
			}

			map.addListener('center_changed', onPanHandler);
		}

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
						lat: centerPoint?.lat || 0,
						lng: centerPoint?.long || 0,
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
					{validPOIs.map((poi) => {
						return (
							<Marker
								key={poi.poi.recid}
								lat={poi.poi.latitude || 0}
								lng={poi.poi.longitude || 0}
								data={poi.poi}
								icon={poi.markerIcon || markerIcon}
								handler={onPOISelectHandler}
								selectedPOI={selectedPOI}
								setSelectedPOI={setSelectedPOI}
								listingsCategoryMap={
									listingsCategoryMap
								}
							/>
						);
					})}
				</GoogleMap>
			</div>
		);
	},
);

export default GoogleMapProvider;
