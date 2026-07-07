import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { IconProps } from '../Icon';
export type AmenityLabelSizes = 'sm' | 'lg';
export type AmenityLabelProps = {
    /**
     * The title of the amenity
     */
    title: string;
    /**
     * The icon to display
     */
    icon?: IconProps;
    /**
     * The size variant of the amenity label
     */
    size?: AmenityLabelSizes;
    /**
     * Aria label attribute for screen readers
     */
    'aria-label'?: string;
} & SVComponentWithRef;
/**
 * A visual indication of an amenity that a listing has.
 *
 * The `aria-label` prop will override the default screen reader only label of "Amenity".
 *
 * See the "System Assets/Icon" component for icon options.
 */
declare const AmenityLabel: ({ title, icon, size, className, ref, ...args }: AmenityLabelProps) => React.JSX.Element | null;
export default AmenityLabel;
