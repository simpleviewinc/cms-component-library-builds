import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { type ButtonProps } from '../Button';
import type { PopoverArgs } from '../../hooks/usePopover/usePopover';
import { LinkAsset } from '../Link';
import { IconProps } from '../Icon';
export type OverflowNavbarProps = {
    /**
     * An array of navaigation links from a collection.
     */
    navLinks: {
        /**
         * Title of the navigation link.
         */
        title: string;
        /**
         * Title of the navigation link.
         */
        link: LinkAsset;
    }[];
    /**
     * Props for the popover trigger button.
     */
    triggerButtonProps?: ButtonProps;
    /**
     * The text to display in the popover trigger button. Will default to 'All Categories' if not provided.
     */
    triggerButtonText?: string;
    /**
     * The text to display in the popover trigger button in mobile view. Will default non-mobile or 'All Categories' if not provided.
     */
    triggerButtonTextMobile?: string;
    /**
     * Props for the popover trigger button. Will default to non-mobile if not provided.
     */
    triggerButtonMobileProps?: ButtonProps;
    /**
     * Props for the popover close button.
     */
    closeButtonProps?: ButtonProps;
    /**
     * The position args for the popover.
     */
    popoverPositionArgs?: PopoverArgs;
    /**
     * The icon to display after the nav links in the popover.
     */
    linkIcon?: IconProps;
    /**
     * The gap between the link container and the overflow button. Units are in px.
     */
    navLinkGap?: number;
    /**
     * The text to show before the visible links.
     */
    navLinkDescriptorText?: string;
    /**
     * The max to show before they move to the overflow popover.
     */
    maxVisible?: number;
} & SVComponentWithRef;
/**
 * Non-primary navigation that will show links and a popup with any overflow links.
 */
declare const OverflowNavbar: ({ navLinks, popoverPositionArgs, triggerButtonProps, closeButtonProps, triggerButtonText, triggerButtonTextMobile, triggerButtonMobileProps, linkIcon, navLinkGap, navLinkDescriptorText, maxVisible, className, ref, ...otherProps }: OverflowNavbarProps) => React.JSX.Element;
export default OverflowNavbar;
