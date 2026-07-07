import React from 'react';
import type { SwiperOptions } from 'swiper/types';
import 'swiper/swiper.min.css';
import type { SVComponentWithRef } from '../../types/shared';
export type SliderProps = {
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
     * Thumbnails to show below the slider.
     */
    thumbnails?: React.ReactElement[];
    children: React.ReactElement[];
} & SVComponentWithRef;
/**
 * The slider component is used to display a series of slides without taking up too much vertical space on the page.
 */
declare const Slider: ({ slidesPerView, centeredSlides, showDots, spaceBetween, className, children, thumbnails, ref, }: SliderProps) => React.JSX.Element;
export default Slider;
