import React from 'react';
import { SVComponentWithRef } from '../../types/shared';
import { LinkAsset } from '../Link';
import { IconProps } from '../Icon';
export declare const socialTypes: {
    readonly facebook: import("@fortawesome/fontawesome-common-types").IconDefinition;
    readonly instagram: import("@fortawesome/fontawesome-common-types").IconDefinition;
    readonly snapchat: import("@fortawesome/fontawesome-common-types").IconDefinition;
    readonly tiktok: import("@fortawesome/fontawesome-common-types").IconDefinition;
    readonly 'twitter-x': import("@fortawesome/fontawesome-common-types").IconDefinition;
    readonly youtube: import("@fortawesome/fontawesome-common-types").IconDefinition;
    readonly linkedin: import("@fortawesome/fontawesome-common-types").IconDefinition;
    readonly reddit: import("@fortawesome/fontawesome-common-types").IconDefinition;
    readonly pinterest: import("@fortawesome/fontawesome-common-types").IconDefinition;
};
export type SocialTypes = typeof socialTypes;
export type SocialTypeOption = keyof SocialTypes | 'custom';
type SocialIconBaseProps = {
    /**
     * The socials icon to display
     */
    socialName: SocialTypeOption;
    /**
     * Sets the size of the icon
     */
    sizeVariant?: 'sm' | 'md' | 'lg';
    /**
     * The 'custom' socials icon to display
     */
    customIcon?: IconProps;
};
type SocialIconAnchorProps = SocialIconBaseProps & {
    /**
     * The social link for the icon. When provided, renders as an `<a>` tag.
     */
    link: LinkAsset;
} & SVComponentWithRef<'a'>;
type SocialIconSpanProps = SocialIconBaseProps & {
    /**
     * When absent, renders as a `<span>` tag.
     */
    link?: undefined;
} & SVComponentWithRef<'span'>;
export type SocialIconProps = SocialIconAnchorProps | SocialIconSpanProps;
/**
 * The Social Icons component displays any number of social media links with icons, plus an optional title.
 *
 * The following CSS variables can be used to override default styles:
 * - `--social-icon-color-override` sets the icon color
 * - `--social-icon-background-override` sets the icon background color if `variant` is set to `link`
 * - `--social-icon-border-radius-override` sets the border radius.
 * - `--social-icon-aspect-ratio-override` sets the aspect-ratio.
 * - `--social-icon-width-override` sets the width of the entire clickable area.
 */
declare const SocialIcon: (props: SocialIconProps) => React.JSX.Element;
export default SocialIcon;
