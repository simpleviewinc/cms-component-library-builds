import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { PopoverArgs } from '../../hooks/usePopover/usePopover';
import { ButtonProps } from '../Button';
import { SocialTypeOption } from '../SocialIcon/SocialIcon';
import { IconProps } from '../Icon';
export type ShareButtonProps = {
    /**
     * Controls for the popover behavior
     */
    popoverArgs?: PopoverArgs;
    /**
     * Icon to display in the button
     */
    buttonIcon?: ButtonProps['startIcon'];
    /**
     * Text to display in the button
     */
    buttonText?: string;
    /**
     * The color variant to use for the button (does not apply to the popover menu)
     */
    colorVariant?: 'light' | 'dark';
    /**
     * The URL of the page to share
     */
    pageUrl?: string;
    /**
     * The title of the page to share
     */
    pageTitle?: string;
} & SVComponentWithRef<'button'>;
export type ShareButtonMenuItem = {
    /**
     * A unique identifier for the menu item
     */
    id: string;
    /**
     * The `aria-label` text for the menu item
     */
    label: string;
    /**
     * The color of the icon for the share option (defaults to gray-600)
     */
    iconColor?: string;
    /**
     * The icon for the share option
     */
    icon: SocialTypeOption;
    /**
     * The icon for the share option when `icon` is set to `custom`
     */
    customIcon?: IconProps;
    /**
     * A function that returns the URL for the share option
     * @param args - { pageUrl, pageTitle }
     * @returns string
     */
    getUrl: (args: {
        pageUrl: string;
        pageTitle: string;
    }) => string;
};
/**
 * A button that opens a popover with share options
 *
 * CSS Custom Properties:
 * - `--share-button-backdrop-filter-override`: The backdrop filter to apply to the share button
 * - `--share-button-background-color-override`: The background color to apply to the share button
 * - `--share-button-background-color-hover-override`: The background color to apply to the share button on hover
 * - `--share-button-background-color-disabled-override`: The background color to apply to the share button when disabled
 * - `--share-button-disabled-text-opacity-override`: The opacity to apply to the text of the share button when disabled
 * - `--share-button-menu-background-override`: The background color to apply to the share button menu
 */
declare const ShareButton: ({ className, popoverArgs, buttonIcon, buttonText, colorVariant, pageUrl, pageTitle, ref, ...otherProps }: ShareButtonProps) => React.JSX.Element;
export default ShareButton;
