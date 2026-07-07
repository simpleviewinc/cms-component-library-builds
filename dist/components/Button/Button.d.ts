import React from 'react';
import { IconProps } from '../Icon';
import { SVComponentWithChildrenAndRef } from '../../types/shared';
import { LinkButtonStyleVariants, LinkButtonSizes } from '../../types/link-button';
export type ButtonProps<C extends React.ElementType = 'button'> = {
    /**
     * Sets the visual size of the button.
     */
    size?: keyof typeof LinkButtonSizes;
    /**
     * Set the visual style of the button; these variants are shared with the `Link` component.
     *
     * `inherit` - This variant will inherit all the styles of its parent.
     */
    variant?: keyof typeof LinkButtonStyleVariants | 'custom';
    /**
     * Font Awesome icon to be used as the start icon.
     */
    startIcon?: IconProps;
    /**
     * Font Awesome icon to be used as the end icon.
     */
    endIcon?: IconProps;
    /**
     * Sets the aria-label if there is no children content and only an icon in the button.
     */
    label?: string;
    /**
     * Sets the `popovertarget` attribute for the button
     */
    popoverTarget?: string;
    /**
     * Sets the html tag to be used for the root.
     */
    as?: C;
} & Omit<SVComponentWithChildrenAndRef<C>, 'as' | 'size' | 'label' | 'popoverTarget'>;
/**
 * The button component is used to trigger an action or event where the primary intention is not navigation.
 *
 * The `startIcon` and `endIcon` properties accept a `name` and `appearance`, see [Font Awesome](https://fontawesome.com/v6/search) for all available icons.
 *
 * The following sampling of CSS variables can used to with the `custom` variant for custom styling:
 * - `--custom-btn-text-color` sets the color of the button text.
 * - `--custom-btn-bg-color` sets the color of the button background.
 * - `--custom-btn-font-size` sets the font size of the button text.
 * - `--custom-btn-inline-padding` and `--custom-block-padding` sets the button padding.
 *
 * See the `Custom Button` story for the full list of CSS variables.
 */
declare const Button: <C extends React.ElementType = "button">({ children, className, size, variant, label, as, startIcon, endIcon, ref, ...props }: ButtonProps<C>) => React.JSX.Element;
export default Button;
