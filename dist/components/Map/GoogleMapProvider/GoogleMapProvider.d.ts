import React from 'react';
import type { Coordinates, MapPoi, MapMarkerIcon } from '../types';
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
    setSelectedPOI?: React.Dispatch<React.SetStateAction<MapPoi['id'] | undefined>>;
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
declare const GoogleMapProvider: ({ apiKey, defaultCenter, zoom, onPanHandler, pois, markerIcon, onPOISelectHandler, defaultSelectedPOI, selectedPOI: selectedPOIArg, setSelectedPOI: setSelectedPOIArg, width, height, ref, ...otherProps }: GoogleMapProps) => React.JSX.Element;
export default GoogleMapProvider;
