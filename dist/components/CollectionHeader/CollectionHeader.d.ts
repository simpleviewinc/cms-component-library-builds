import React from 'react';
import { HeadingType, SVComponentWithRef } from '../../types/shared';
import { LinkProps } from '../Link';
import { IconProps } from '../Icon';
export type CollectionHeaderProps = {
    /**
     * The title for the heading area
     */
    title?: string;
    /**
     * The view all button name for the heding area
     */
    buttonName?: string;
    /**
     * The link props for the view all button
     */
    link?: LinkProps;
    /**
     * The end icon for the view all button
     */
    linkEndIcon?: IconProps;
    /**
     * The heading of the row component
     */
    heading?: HeadingType;
    /**
     * Adds a horizontal separator under the heading
     */
    separator?: boolean;
} & SVComponentWithRef;
declare const CollectionHeader: ({ className, title: rowTitle, heading: rowHeading, link: linkDetails, linkEndIcon: rowLinkEndIcon, buttonName: buttonLabel, separator, ref, ...otherProps }: CollectionHeaderProps) => React.JSX.Element | null;
export default CollectionHeader;
