import React, { ComponentProps } from 'react';
import 'swiper/swiper.min.css';
import { SVComponentWithRef, HeadingType } from '../../types/shared';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
import { CarouselComponentKey, CarouselComponentMap } from './types';
export type CarouselProps<T extends CarouselComponentKey = CarouselComponentKey> = {
    /**
     * The data array to render
     */
    dataArray: ComponentProps<CarouselComponentMap[T]>[];
    /**
     * The title for the heading area
     */
    carouselTitle?: string;
    /**
     * The view all button name for the heding area
     */
    carouselButtonName?: string;
    /**
     * The link props for the view all button
     */
    carouselLink?: LinkProps;
    /**
     * The end icon for the view all button
     */
    carouselLinkEndIcon?: IconProps;
    /**
     * The heading of the Carousel component
     */
    carouselHeading?: HeadingType;
    /**
     * The type of component to render
     */
    componentType: T;
    /**
     * Remove the default max width and inline padding
     */
    fullwidth?: boolean;
    /**
     * Fallback component to render while the slide component is loading. Defaults to a 224px high blank space.
     */
    fallback?: React.ReactNode;
} & SVComponentWithRef;
/**
 * Takes an array of data and renders it as a Carousel of components
 * of given `componentType`. It also can optionally render a heading area
 * with title and button.
 *
 * Each `componentType` has a maximum supported number of slides, if more
 * slides than that are provided, they will be truncated.
 */
declare const Carousel: ({ className, carouselTitle, carouselHeading, carouselLink, carouselLinkEndIcon, carouselButtonName: buttonLabel, dataArray, componentType, fullwidth, fallback, ref, ...args }: CarouselProps) => React.JSX.Element | null;
export default Carousel;
