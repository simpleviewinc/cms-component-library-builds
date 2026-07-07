import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import TextStyleVariants, { TextWeightVariants } from '../Text/TextStyleVariants';
export type PriceRatingType = 1 | 2 | 3 | 4 | 5;
export type PriceScaleProps = {
    /**
     * Sets the price level on a scale of 5
     */
    level: PriceRatingType;
    /**
     * Sets the money sign. Default is "$".
     */
    sign?: string;
    /**
     * Sets the visual size of the text.
     */
    variant?: keyof typeof TextStyleVariants;
    /**
     * Sets the visual size of the text.
     */
    weight?: keyof typeof TextWeightVariants;
} & SVComponentWithRef<'span'>;
/**
 * The PriceScale component returns a simple `<span>` tag with five money signs in a row. The specified level determines how many signs are fully opaque.
 */
declare const PriceScale: ({ level, sign, variant, weight, className, ref, ...props }: PriceScaleProps) => React.JSX.Element;
export default PriceScale;
