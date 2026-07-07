import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
declare enum MarqueeStyleVariants {
    variant1 = "marquee-variant1",
    variant2 = "marquee-variant2",
    variant3 = "marquee-variant3",
    variant4 = "marquee-variant4",
    variant5 = "marquee-variant5",
    variant6 = "marquee-variant6",
    variant7 = "marquee-variant7",
    variant8 = "marquee-variant8",
    billboard1 = "billboard-variant1",
    billboard2 = "billboard-variant2",
    billboard3 = "billboard-variant3",
    billboard4 = "billboard-variant4",
    billboard5 = "billboard-variant5",
    mosaic1 = "mosaic-variant1",
    mosaic2 = "mosaic-variant2"
}
export type MarqueeProps<C extends React.ElementType = 'div'> = {
    /**
     * Sets the html tag to be used for the root.
     */
    as?: C;
    /**
     * Sets the layout style.
     */
    variant?: keyof typeof MarqueeStyleVariants;
} & Omit<SVComponentWithChildrenAndRef<C>, 'as' | 'variant'>;
/**
 * The Marquee component accepts any children and arranges them into a grid whose layout is determined by the `variant` prop.
 */
declare const Marquee: <C extends React.ElementType = "div">({ as, variant, className, children, ...otherProps }: MarqueeProps<C>) => React.JSX.Element;
export default Marquee;
