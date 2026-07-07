import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import TextStyleVariants, { TextWeightVariants } from './TextStyleVariants';
export type TextProps<C extends React.ElementType = 'p'> = {
    /**
     * Sets the html tag to be used for the root.
     */
    as?: C;
    /**
     * Sets the visual size of the text.
     */
    variant?: keyof typeof TextStyleVariants;
    /**
     * Sets the visual size of the text.
     */
    weight?: keyof typeof TextWeightVariants;
} & Omit<SVComponentWithChildrenAndRef<C>, 'as' | 'variant' | 'weight'>;
/**
 * The text component is used to render text
 * and paragraphs
 */
declare const Text: <C extends React.ElementType = "p">({ as, variant, weight, children, className, ...extraProps }: TextProps<C>) => React.JSX.Element;
export default Text;
