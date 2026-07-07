import React from 'react';
import { SVComponentWithRef, HeadingType, MediaType } from '../../types/shared';
import { LinkAsset, type LinkProps } from '../Link';
export type AnnouncementsProps = {
    /**
     * The id of the announcement slide.
     */
    id: string;
    /**
     * The title of the announcement slide.
     */
    title: string;
    /**
     * The desctiption of the announcement slide.
     */
    description?: string;
    /**
     * The link object for the announcement slide.
     */
    link?: LinkAsset;
    /**
     * The asset object of the announcement slide.
     */
    asset?: MediaType;
    /**
     * The label of the call to action button. Default: 'Read More'.
     */
    ctaLabel?: string;
    /**
     * The background color of the announcement slide.
     */
    slideColor?: string;
    /**
     * Determines the heading tag of the announcement title.
     */
    heading?: HeadingType;
    /**
     * Overrides for the call to action button styling that appears if there is a link in the slide object.
     */
    ctaButtonProps?: Omit<LinkProps, 'to'> & {
        label?: string | React.ReactElement;
    };
    /**
     * Toggles the visibility of the image.
     */
    hideImage?: boolean;
    /**
     * Toggles the visibility of the `Read More` button.
     */
    hideLink?: boolean;
    /**
     * Changes the content of the close button.
     */
    closeButtonContent?: string | React.ReactElement;
} & SVComponentWithRef;
/**
 * An announcement banner at the top of a page.
 *
 * The following CSS variables can be utilized to override default styles:
 * - `--announcements-bg-color-override`: An override for the background color that can be set at slide level.
 * - `--announcements-close-transition-override`: Overrides the transitions when Announcements closes.
 * - `--announcements-padding-override`: Overrides the padding of the Announcements.
 * - `--announcements-body-content-max-width-override`: Overrides the max-width of the Announcements content.
 * - `--announcements-color-override`: Overrides the text color for the Announcements component.
 * - `--announcements-title-font-size-override`, `--announcements-title-line-height-override`, `--announcements-title-letter-spacing-override`, `--announcements-title-font-weight-override`: Overrides for the Announcements title text.
 * - `--announcements-description-font-size-override`, `--announcements-description-line-height-override`, `--announcements-description-letter-spacing-override`, `--announcements-description-font-weight-override`: Overrides for the Announcements description text.
 * - `--announcements-image-max-width-override`, `--announcements-image-max-height-override`: Overrides for the Announcements image size.
 * - `--announcements-image-border-radius-override`: Overrides for the Announcements image border radius.
 */
declare const Announcements: ({ id, title, description, link, asset, ctaLabel, slideColor, heading, ctaButtonProps, hideImage, hideLink, closeButtonContent, className, ref, style, ...otherProps }: AnnouncementsProps) => React.JSX.Element;
export default Announcements;
