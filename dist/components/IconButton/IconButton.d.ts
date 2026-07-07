import React from 'react';
import { IconProps, IconSizeOption } from '../Icon/Icon';
import { LinkButtonStyleVariants, LinkButtonSizes } from '../Button';
import { SVComponentWithRef } from '../../types/shared';
export type IconButtonProps = {
    /**
     * The Font Awesome icon definition
     */
    def: IconProps['def'];
    /**
     * Sets the aria-label attribute for the button
     */
    label: string;
    /**
     * Sets the size of the icon
     */
    iconSize?: IconSizeOption;
    /**
     * Sets the visual style of the button; these variants are shared with the `Link` component.
     *
     * `inherit` - This variant will inherit all the styles of its parent.
     */
    variant?: keyof typeof LinkButtonStyleVariants;
    /**
     * Sets the visual size of the button.
     */
    size?: keyof typeof LinkButtonSizes;
    /**
     * Sets the `popovertarget` attribute for the button
     */
    popoverTarget?: string;
} & SVComponentWithRef<'button'>;
/**
 * The IconButton component uses the Button and Icon components to create a custom icon button
 */
declare const IconButton: ({ def, label, iconSize, variant, size, className, ref, ...props }: IconButtonProps) => React.JSX.Element;
export default IconButton;
