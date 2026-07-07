import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { type AvatarSizeOption, type AvatarProps } from '../Avatar/Avatar';
import { LinkAsset } from '../Link';
export type AvatarGroupProps = {
    /**
     * Aria label attribute for screen readers
     */
    'aria-label'?: string;
    /**
     * Data for the Avatar image component.
     */
    avatarData: AvatarProps;
    /**
     * The text for the first line of text next to the image.
     */
    headerText?: string;
    /**
     * The text for the second line of text next to the image.
     */
    subHeaderText?: string;
    /**
     * The link object for the avatar group.
     */
    link?: LinkAsset;
    /**
     * Sets the size of the avatar group.
     */
    sizeVariant?: Exclude<AvatarSizeOption, 'xs' | '2xl' | 'custom'>;
} & SVComponentWithRef;
/**
 * An avatar image with related text fields.
 */
declare const AvatarGroup: ({ avatarData, headerText, subHeaderText, link, sizeVariant, className, ref, ...otherProps }: AvatarGroupProps) => React.JSX.Element;
export default AvatarGroup;
