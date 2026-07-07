import React from 'react';
import { SVComponentWithRef } from '../../../types/shared';
export type ActiveSlideIndicatorProps = {
    /**
     * Sets the visual size of the indicator dots.
     */
    size?: 'small' | 'medium' | 'large';
    /**
     * Sets the total number of dots.
     */
    totalSlides: number;
    /**
     * Sets the color variant of the dots.
     */
    colorVariant?: 'light' | 'dark';
    /**
     * Sets the current active slide using a zero based index. The first slide is 0.
     */
    activeSlide: number;
    /**
     * A function that changes the state of isOpen based on a user event, like a click.
     */
    setActiveSlide?: React.Dispatch<React.SetStateAction<number>>;
    handleIndicatorClick?: (e: React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>) => void;
} & SVComponentWithRef;
/**
 * The slide indicator component is intended to visually display a slide position and is not navigation.
 */
declare const ActiveSlideIndicator: ({ className, size, activeSlide, totalSlides, colorVariant, setActiveSlide, handleIndicatorClick, ref: forwardedRef, ...props }: ActiveSlideIndicatorProps) => React.JSX.Element;
export default ActiveSlideIndicator;
