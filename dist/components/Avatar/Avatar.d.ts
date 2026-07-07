import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import type { MediaType } from '../../types/shared';
import { type IconProps } from '../Icon';
import { type LinkAsset } from '../Link';
export declare enum AvatarSizes {
    'xs' = "1.5",
    'sm' = "2",
    'md' = "2.5",
    'lg' = "3",
    'xl' = "3.5",
    '2xl' = "4"
}
export declare enum AvatarSvgIconSizes {
    'xs' = "1",
    'sm' = "1.25",
    'md' = "1.5",
    'lg' = "1.75",
    'xl' = "2",
    '2xl' = "2"
}
export type AvatarSizeOption = keyof typeof AvatarSizes | 'custom';
export type AvatarProps = {
    /**
     * Aria label attribute for screen readers
     */
    'aria-label'?: string;
    /**
     * An image or icon to be displayed.
     */
    avatarAsset?: MediaType | IconProps | React.ReactNode;
    /**
     * The default image or icon to display if no `avatarImage` is provided.
     */
    avatarDefaultAsset: MediaType | IconProps | React.ReactNode;
    /**
     * The size of the avatar container. If using a MediaType with image sources,
     * ensure the image was generated with matching dimensions for optimal display.
     */
    avatarSize?: AvatarSizeOption;
    /**
     * If `avatarSize` is set to 'custom', sets the custom size of the avatar container
     * as a number in 'rem' units. If using a MediaType with image sources, ensure the
     * image was generated with matching dimensions for optimal display.
     */
    customSize?: number;
    /**
     * A link for the avatar.
     */
    avatarLink?: LinkAsset;
} & SVComponentWithRef;
/**
 * An avatar that displays an image or icon.
 */
declare const Avatar: ({ avatarAsset, avatarDefaultAsset, avatarSize, customSize, avatarLink, style, className, ref, ...otherProps }: AvatarProps) => React.JSX.Element;
export default Avatar;
