import React from 'react';
import 'swiper/swiper.min.css';
import 'swiper/swiper-bundle.min.css';
import type { SVComponentWithRef } from '../../types/shared';
export type ListingMediaSliderProps = {
    children: React.ReactElement[];
} & SVComponentWithRef;
/**
 * The slider component is used to display a series of slides without taking up too much vertical space on the page.
 */
declare const ListingMediaSlider: ({ className, children, ref: forwardedRef, }: ListingMediaSliderProps) => React.JSX.Element;
export default ListingMediaSlider;
