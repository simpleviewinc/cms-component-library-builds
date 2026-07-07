import React from 'react';
import type { SwiperOptions } from 'swiper/types';
import 'swiper/swiper.min.css';
import { MediaType, SVComponentWithRef } from '../../types/shared';
import { CarouselArrowsProps } from '../Pagination/CarouselArrows';
export type LightboxSliderItemType = {
    _id: string;
    source?: string;
    type: MediaType['type'];
    defaultImage?: string;
    caption?: string;
    credit?: string;
};
export type LightboxSliderProps = {
    /**
     * The number of slides to show at a time, or an object of breakpoints and the number of slides to show at that breakpoint, (e.g. `{ default: 1, breakpoints: [{ 640: { slidesPerView: 2 }}]}`). Use a number with a decimal to show a fraction of a slide (e.g. `3.333`).
     */
    slidesPerView?: number | {
        default?: number;
        breakpoints: SwiperOptions['breakpoints'];
    };
    /**
     * Will center the active slide if `true`.
     */
    centeredSlides?: boolean;
    /**
     * The number of pixels between slides.
     */
    spaceBetween?: number;
    /**
     * Whether to show the pagination dots.
     */
    showDots?: boolean;
    /**
     * The status of the Lightbox popup.
     */
    isOpen: boolean | boolean[];
    /**
     * The items to render in the slider.
     */
    items: LightboxSliderItemType[];
} & Omit<CarouselArrowsProps, 'onButtonClick'> & SVComponentWithRef;
/**
 * The Lightbox Slider is used for displaying a slider in the lightbox suite and is used in the Lightbox Media component.
 */
declare const LightboxSlider: ({ slidesPerView, centeredSlides, showDots, spaceBetween, className, items, isOpen, size: carouselArrowSize, variant: carouselArrowVariant, prevIcon: carouselArrowPrevIcon, nextIcon: carouselArrowNextIcon, isPrevDisabled: carouselArrowIsPrevDisabled, isNextDisabled: carouselArrowIsNextDisabled, ref: forwardedRef, }: LightboxSliderProps) => React.JSX.Element;
export default LightboxSlider;
