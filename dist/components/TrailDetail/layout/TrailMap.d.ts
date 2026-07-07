import React from 'react';
import { SVComponentWithRef } from '../../../types/shared';
import { MapProps } from '../../Map';
import { MapPlaceholderProps } from '../../MapPlaceholder';
import { ExpandButtonProps } from '../../ExpandButton';
export type TrailMapProps = {
    /**
     * Latitude coordinate to center the map.
     */
    latitude: number;
    /**
     * Longitude coordinate to center the map.
     */
    longitude: number;
    /**
     * Show the Map Placholder before initializing the map.
     */
    useMapPlaceholder?: boolean;
    /**
     * Show the map expand button that will open the map in a lightbox.
     */
    hideMapExpandButton?: boolean;
    /**
     * Text overrride for the map's expand button.
     */
    mapExpandButtonText?: string;
    /**
     * Icon overrride for the map's expand button.
     */
    mapExpandButtonIcon?: ExpandButtonProps['icon'];
    /**
     * Props to overrride the map defaults.
     */
    mapProps?: MapProps;
    /**
     * Props to overrride the map placeholder defaults.
     */
    mapPlaceholderProps?: MapPlaceholderProps;
} & SVComponentWithRef;
declare const TrailMap: ({ latitude, longitude, useMapPlaceholder, hideMapExpandButton, mapProps, mapExpandButtonText, mapExpandButtonIcon, mapPlaceholderProps, className, ref, ...otherProps }: TrailMapProps) => React.JSX.Element;
export default TrailMap;
