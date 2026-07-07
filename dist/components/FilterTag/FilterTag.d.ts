import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
export type FilterTagSizes = 'sm' | 'md' | 'lg';
export type FilterTagVariants = 'gray' | 'brand';
export type FilterTagProps = {
    /**
     * Title of the filter tag
     */
    title: string;
    /**
     * The size of the filter tag
     */
    size?: FilterTagSizes;
    /**
     * The variant of the filter tag
     */
    variant?: FilterTagVariants;
    /**
     * Aria label attribute for screen readers
     */
    'aria-label'?: string;
    /**
     * Whether the filter tag is disabled
     */
    disabled?: boolean;
} & SVComponentWithRef<'button'>;
/**
 * The FilterTag component displays a filter tag, which can be used to remove LEO search filters.
 *
 * The `aria-label` prop will override the default screen reader only label of `Remove filter "{title}"`.
 */
declare const FilterTag: ({ size, variant, title, className, disabled, ...args }: FilterTagProps) => React.JSX.Element;
export default FilterTag;
