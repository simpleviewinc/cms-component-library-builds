import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { IconProps } from '../Icon';
export type StickerProps = {
    /**
     * The text to display in the sticker.
     */
    title?: string;
    /**
     * Takes an HTML element or React Element that renders out an icon and prepends it to the `children`.
     */
    startIcon?: IconProps;
    /**
     * Takes an HTML element or React Element that renders out an icon and appends it to the `children`.
     */
    endIcon?: IconProps;
    /**
     * Sets the visual size of the sticker.
     */
    size?: 'small' | 'medium' | 'large';
    /**
     * The colors of the sticker. Dark is only available to the square shape.
     */
    colorVariant?: 'brand' | 'gray' | 'dark';
} & SVComponentWithRef<'span'>;
/**
 * The sticker component helps highlight important information. It's primarily used for communicating secondary or additional information to text.
 */
declare const Sticker: ({ title, colorVariant, size, startIcon, endIcon, className, ref, ...props }: StickerProps) => React.JSX.Element;
export default Sticker;
