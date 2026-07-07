import React from 'react';
import { IconProps } from '../../Icon';
import { SVComponentWithRef } from '../../../types/shared';
export type CarouselArrowsProps = {
    /**
     * Sets the visual size of the button.
     */
    size?: 'small' | 'large';
    /**
     * Sets the visual style of the button
     */
    variant?: 'primary' | 'outline' | 'transparent';
    /**
     * Takes an HTML element or React Element that renders out an icon in the `previous` button.
     */
    prevIcon?: IconProps;
    /**
     * Takes an HTML element or React Element that renders out an icon in the `next` button.
     */
    nextIcon?: IconProps;
    /**
     * Indicates whether the previous button should be disabled.
     */
    isPrevDisabled?: boolean;
    /**
     * Indicates whether the next button should be disabled.
     */
    isNextDisabled?: boolean;
    /**
     * Function to be called when the previous/next buttons are clicked.
     */
    onButtonClick: (dir: string) => void;
} & SVComponentWithRef;
/**
 * The slide pagination component is used to add previous and next buttons to an array of viewable data such as slides.
 * This component does not house logic and is just a navigaton piece with a function that will return either a `prev` or `next` string depending on the button clicked.
 */
declare const CarouselArrows: ({ className, size, variant, prevIcon, nextIcon, isPrevDisabled, isNextDisabled, onButtonClick, ref: forwardedRef, ...props }: CarouselArrowsProps) => React.JSX.Element;
export default CarouselArrows;
