import React from 'react';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import { IconProps } from '../Icon';
export type ExpandButtonProps = {
    /**
     * Font Awesome icon to be placed to the left of the button text. If nothing is passed in, no icon will show.
     */
    icon?: IconProps['def'];
    /**
     * Aria label attribute for screen readers
     */
    'aria-label'?: string;
} & SVComponentWithChildrenAndRef<'button'>;
/**
 * ExpandButton outputs a button with an icon and custom text. Ideal for triggering hidden content to show.
 */
declare const ExpandButton: ({ children, icon, className, ref, ...otherProps }: ExpandButtonProps) => React.JSX.Element;
export default ExpandButton;
