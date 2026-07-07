import React from 'react';
import { IconDefinition } from '@fortawesome/fontawesome-svg-core';
import { FontAwesomeIconProps } from '@fortawesome/react-fontawesome';
import { SVComponentWithRef } from '../../types/shared';
import '@fortawesome/fontawesome-svg-core/styles.css';
export declare enum IconSizes {
    'xs' = "0.625rem",
    'sm' = "0.875rem",
    'md' = "1.125rem",
    'lg' = "1.375rem",
    'xl' = "1.625rem",
    '2xl' = "2.125rem"
}
export type IconSizeOption = keyof typeof IconSizes | 'custom';
export type IconProps = {
    /**
     * The Font Awesome icon definition
     */
    def: IconDefinition;
    /**
     * Sets the size of the icon
     */
    iconSize?: IconSizeOption;
    /**
     * If `iconSize` is set to 'custom', sets the custom size of the icon as a number in 'rem' units
     */
    customSize?: number;
    /**
     * Sets the width of the icon
     */
    widthType?: 'inherit' | 'fixed';
} & SVComponentWithRef<'svg'> & Omit<FontAwesomeIconProps, 'icon'>;
/**
 * The Icon component displays Font Awesome icons (v6 https://fontawesome.com/v6/search).
 *
 * To use, import an icon from a Font Awesome package (e.g., `@fortawesome/pro-solid-svg-icons`) and pass it to the `def` prop.
 *
 * Example: `import { faCaretRight } from '@fortawesome/pro-solid-svg-icons';` `<Icon def={faCaretRight} />`
 */
declare const Icon: ({ def: iconDef, widthType, iconSize, customSize, className, ref, ...props }: IconProps) => React.JSX.Element;
export default Icon;
