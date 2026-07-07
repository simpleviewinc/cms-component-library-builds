import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { WeatherAPIResponseDay } from '../../types/weather';
import { LinkAsset } from '../Link';
export type WeatherProps = {
    /**
     * An optional link to an external website.
     */
    link?: LinkAsset;
    /**
     * Weather data from the API (`data.current`). Icon (`data.current.icon`) is applied as a class name (for use with `weathericons`) unless it is a url, then that image will render.
     */
    currentWeather?: WeatherAPIResponseDay;
} & SVComponentWithRef;
/**
 * The Weather component displays weather information and optionally links to an external website.
 */
declare const Weather: ({ link, currentWeather, className, ref, ...args }: WeatherProps) => React.JSX.Element | null;
export default Weather;
