import React from 'react';
import { SVComponentWithRef, ImageType } from '../../types/shared';
import { type ButtonProps } from '../Button';
import { type LinkAsset } from '../Link';
import { type CookieType } from '../../hooks';
import { type IconProps } from '../Icon';
import { TextInputProps } from '../TextInput';
export type PopupCalloutProps = {
    /**
     * The title of the popup.
     */
    title?: string;
    /**
     * The description of the popup.
     */
    description?: string;
    /**
     * The image of the popup.
     */
    image?: ImageType;
    /**
     * The variant for the button on the popup.
     */
    buttonVariant?: ButtonProps['variant'];
    /**
     * The size of the button on the popup
     */
    buttonSize?: ButtonProps['size'];
    /**
     * The button text of the popup.
     */
    buttonText?: string;
    /**
     * The link for the button on the popup if the button should redirect.This will not be used if `formFields` are used. `onSubmit` will control the button function.
     */
    buttonLink?: LinkAsset;
    /**
     * The handler for the form submission button on the popup. Will only be implemented if `formField` is provided.
     */
    onSubmit?: (event: React.FormEvent) => void;
    /**
     * The forms fields.
     */
    formFields?: TextInputProps[];
    /**
     * Icon override for the button that closes the banner
     */
    closeIcon?: IconProps;
    /**
     * The props for the cookie handling.
     */
    cookieProps: CookieType;
    /**
     * Set is the popup will show when user is exiting window.
     */
    showOnExit?: boolean;
    /**
     * The time delay (in ms) for the popup to display.
     */
    delayTime?: number;
    /**
     * Sets the Y threshold for the user to be able to scroll to trigger the popup to display.
     */
    scrollThreshold?: number;
    /**
     * An override to forceable view the popup and not set cookies. This works in 'dev' environment only for testing / styling purposes.
     */
    forcePopupToShow?: boolean;
} & SVComponentWithRef<'dialog'>;
/**
 * A callout that pops up over the top of a website. Often used to capture subscribe information.
 *
 *
 * Some relevant CSS variables to use for styling:
 * - `--popup-callout-background-color-override` to override the screen background color when the popup is open
 * - `--popup-callout-backdrop-filter-override` to override the screen backdrop-filter, like blur, when the popup is open
 *
 *
 * - `--popup-callout-inner-height-open-override` to override the popup window's height.
 * - `--popup-callout-inner-max-width-override` to override the popup window's max-width.
 * - `--popup-callout-inner-margin-override` to override the popup window's margin.
 * - `--popup-callout-inner-padding-override` to override the popup window's padding.
 * - `--popup-callout-inner-border-override` to override the popup window's border.
 * - `--popup-callout-inner-border-radius-override` to override the popup window's border-radius.
 * - `--popup-callout-inner-top-override` to override the popup window's top.
 * - `--popup-callout-inner-left-override` to override the popup window's left.
 * - `--popup-callout-inner-box-shadow-override` to override the popup window's box-shadow.
 * - `--popup-callout-inner-background-color-override` to override the popup window's background color.
 */
declare const PopupCallout: ({ cookieProps, title, description, image, buttonVariant, buttonSize, buttonText, buttonLink, onSubmit, formFields, closeIcon, showOnExit, delayTime, scrollThreshold, forcePopupToShow, className, ref, ...otherProps }: PopupCalloutProps) => React.JSX.Element;
export default PopupCallout;
