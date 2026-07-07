import React from 'react';
import { HeadingType, SVComponentWithChildrenAndRef } from '../../types/shared';
export type SocialIconContainerProps = {
    /**
     * Optional title
     */
    title?: string;
    /**
     * Heading level for the title. Defaults to `2`
     */
    heading?: HeadingType;
} & SVComponentWithChildrenAndRef;
/**
 * The Social Icons component displays any number of social media links with icons, plus an optional title.
 *
 * The following CSS variables can be used to override default styles:
 * - `--social-icon-title-color-override` sets the color of the title, if one is present.
 * - Also see `SocialIcon` component for icon specific variables.
 */
declare const SocialIconContainer: ({ children, title, heading, className, ref, ...otherProps }: SocialIconContainerProps) => React.JSX.Element;
export default SocialIconContainer;
