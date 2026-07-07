import React from 'react';
import GoogleMapProvider from './GoogleMapProvider';
import ErrorBoundary from '../ErrorBoundary';
export var MapProviders;
(function (MapProviders) {
    MapProviders["google"] = "map-provider-google";
    // mapbox = 'map-provider-mapbox',
})(MapProviders || (MapProviders = {}));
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
const emptyProps = {
    onPanHandler: () => null,
    pois: [],
    onPOISelectHandler: () => null,
};
const Map = ({ provider = MapProviders.google, pois = emptyProps.pois, defaultCenter, zoom, onPanHandler = emptyProps.onPanHandler, onPOISelectHandler = emptyProps.onPOISelectHandler, defaultSelectedPOI = '', selectedPOI, setSelectedPOI, apiKey = '', markerIcon, width = '100%', height = '100svh', ref, }) => {
    let MapProvider;
    switch (provider) {
        // case MapProviders.somethingElse:
        // 	// Manipulate props to fit the provider if needed
        // 	MapProvider = <SomethingElseMapProvider />;
        // 	break;
        default:
            MapProvider = (React.createElement(GoogleMapProvider, { ref: ref, pois: pois, defaultCenter: defaultCenter, zoom: typeof zoom === 'number' ? zoom : undefined, onPanHandler: onPanHandler, onPOISelectHandler: onPOISelectHandler, defaultSelectedPOI: typeof defaultSelectedPOI === 'number'
                    ? defaultSelectedPOI
                    : undefined, selectedPOI: selectedPOI, setSelectedPOI: setSelectedPOI, markerIcon: markerIcon, apiKey: typeof apiKey === 'string' ? apiKey : '', width: width, height: height }));
    }
    return React.createElement(ErrorBoundary, { name: 'Map' }, MapProvider);
};
export default Map;
