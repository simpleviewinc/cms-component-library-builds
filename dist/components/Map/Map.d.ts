import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import type { Coordinates, MapPoi, MapMarkerIcon } from './types';
export declare enum MapProviders {
    google = "map-provider-google"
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
    setSelectedPOI?: React.Dispatch<React.SetStateAction<MapPoi['id'] | undefined>>;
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
declare const Map: ({ provider, pois, defaultCenter, zoom, onPanHandler, onPOISelectHandler, defaultSelectedPOI, selectedPOI, setSelectedPOI, apiKey, markerIcon, width, height, ref, }: MapProps) => React.JSX.Element;
export default Map;
